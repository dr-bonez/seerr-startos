import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '3.5.2:1',
  releaseNotes: {
    en_US:
      'Connect Radarr and Sonarr works again with current Radarr and Sonarr, which moved where they publish their API key. Requires Radarr 6.4.4.10685:6 or later and Sonarr 4.0.20.3014:7 or later.',
    es_ES:
      'Conectar Radarr y Sonarr vuelve a funcionar con las versiones actuales de Radarr y Sonarr, que cambiaron el lugar donde publican su clave de API. Requiere Radarr 6.4.4.10685:6 o posterior y Sonarr 4.0.20.3014:7 o posterior.',
    de_DE:
      'Radarr und Sonarr verbinden funktioniert wieder mit den aktuellen Versionen von Radarr und Sonarr, die den Ablageort ihres API-Schlüssels geändert haben. Erfordert Radarr 6.4.4.10685:6 oder neuer und Sonarr 4.0.20.3014:7 oder neuer.',
    pl_PL:
      'Akcja „Połącz Radarr i Sonarr” znów działa z aktualnymi wersjami Radarr i Sonarr, które zmieniły miejsce publikowania klucza API. Wymaga Radarr 6.4.4.10685:6 lub nowszego oraz Sonarr 4.0.20.3014:7 lub nowszego.',
    fr_FR:
      'L’action « Connecter Radarr et Sonarr » fonctionne de nouveau avec les versions actuelles de Radarr et Sonarr, qui ont changé l’emplacement où ils publient leur clé d’API. Nécessite Radarr 6.4.4.10685:6 ou une version ultérieure et Sonarr 4.0.20.3014:7 ou une version ultérieure.',
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
