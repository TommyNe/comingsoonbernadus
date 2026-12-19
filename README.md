# Coming Soon

## Mit Docker starten

```sh
docker compose up --build -d
```

Die Seite ist unter <http://localhost:8080> erreichbar. Zum Beenden:

```sh
docker compose down
```

Der Build erstellt die statische Vite-Seite; Caddy liefert sie auf Port 8080 aus. Für einen anderen Host-Port kann in `compose.yaml` die linke Seite der Portzuordnung geändert werden, zum Beispiel `3000:8080`.

## Deployment

Der Workflow unter `.github/workflows/ci-cd.yml` prüft auf Pushes und Pull Requests den Vite- und Docker-Build. Ein Push auf `main` veröffentlicht das Image in GHCR und aktualisiert den Container auf dem Server über WireGuard und SSH. Das Produktions-Compose-Projekt heißt `comingsoon`. Traefik leitet Anfragen aus dem bestehenden externen Docker-Netz `traefik_public` an Caddy auf Container-Port 8080 weiter. Der Container veröffentlicht dafür keinen Host-Port.

Im GitHub-Environment `production` muss `APP_DOMAIN` als Variable auf die gewünschte Domain gesetzt sein. Die Traefik-Konfiguration verwendet den Entry-Point `websecure` und den Zertifikatsresolver `le`, wie in der bisherigen Server-Konfiguration. Die Domain muss auf den Server zeigen und darf nicht bereits von einem anderen Traefik-Router belegt sein.

Im GitHub-Environment `production` werden außerdem die Secrets `WG_PRIVATE_KEY`, `WG_SERVER_PUBLIC_KEY`, `WG_ENDPOINT`, `DEPLOY_SSH_PRIVATE_KEY`, `SSH_KNOWN_HOSTS`, `DEPLOY_HOST`, `DEPLOY_PORT` und `DEPLOY_USER` benötigt. `WG_PRIVATE_KEY` muss zu einem eigenen WireGuard-Peer für dieses Repository gehören. Die Variable `WG_CLIENT_ADDRESS` enthält dessen Tunnel-IP mit Präfix, zum Beispiel `10.66.66.4/32`. Der Server muss GHCR-Images des Repositories abrufen dürfen.

### Zusätzlichen WireGuard-Peer einrichten

1. Auf dem Server mit `sudo wg show wg0 allowed-ips` prüfen, welche Tunnel-IPs bereits vergeben sind. Der bisherige Workflow verwendet `10.66.66.3/32`; `10.66.66.4/32` ist nur ein Beispiel und muss frei sein.
2. Außerhalb des Repositories ein eigenes Schlüsselpaar für diesen Workflow erzeugen:

   ```sh
   umask 077
   mkdir -p ~/.config/comingsoon-wireguard
   wg genkey > ~/.config/comingsoon-wireguard/private.key
   wg pubkey < ~/.config/comingsoon-wireguard/private.key > ~/.config/comingsoon-wireguard/public.key
   ```

3. Auf dem Server in `/etc/wireguard/wg0.conf` einen zusätzlichen Peer eintragen; vorhandene Peers behalten ihre IPs und Schlüssel:

   ```ini
   [Peer]
   PublicKey = <Inhalt von public.key>
   AllowedIPs = 10.66.66.4/32
   ```

   Den Peer für die laufende Schnittstelle ohne Unterbrechung aktivieren: `sudo wg set wg0 peer '<Inhalt von public.key>' allowed-ips 10.66.66.4/32`. Wenn `ip route get 10.66.66.4` keine Route über `wg0` zeigt, zusätzlich `sudo ip route replace 10.66.66.4/32 dev wg0` ausführen. Beim nächsten Start von `wg-quick` wird die Route aus dem dauerhaft eingetragenen Peer erzeugt.
4. Im GitHub-Environment `production` `WG_CLIENT_ADDRESS=10.66.66.4/32` setzen und den Inhalt von `private.key` als Secret `WG_PRIVATE_KEY` hinterlegen. `WG_SERVER_PUBLIC_KEY` und `WG_ENDPOINT` können vom bestehenden Deployment übernommen werden. Falls die Server-Firewall Zugriffe auf SSH nach Quell-IP einschränkt, auch die neue Tunnel-IP freigeben.

Der Workflow verbindet sich weiterhin mit der Server-IP `10.66.66.1` durch den Tunnel. Das neue Schlüsselpaar und die neue Client-IP verhindern, dass sich zwei Deployment-Workflows denselben WireGuard-Peer teilen.
