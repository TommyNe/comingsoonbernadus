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
