import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '2026.12.12:0',
  releaseNotes: {
    en_US: `Updated SearXNG to 2026.12.12.

- Brave web search is now off by default, as its results link through redirect URLs. You can turn it back on in SearXNG's preferences.
- Fixes for the DuckDuckGo, Google, Startpage, Yandex and Mwmbl engines, and image proxy requests no longer hang on hosts that never answer.
- New engines (off by default): NuGet, Purili, Authentic and ecosyste.ms

[Full upstream changes](https://github.com/searxng/searxng/compare/a7128d5d1...24d2ed53d)`,
    es_ES: `SearXNG actualizado a 2026.12.12.

- La búsqueda web de Brave ahora está desactivada por defecto, ya que sus resultados enlazan a través de URL de redirección. Puede volver a activarla en las preferencias de SearXNG.
- Correcciones para los motores DuckDuckGo, Google, Startpage, Yandex y Mwmbl, y las solicitudes del proxy de imágenes ya no se quedan colgadas con servidores que nunca responden.
- Nuevos motores (desactivados por defecto): NuGet, Purili, Authentic y ecosyste.ms

[Todos los cambios de upstream](https://github.com/searxng/searxng/compare/a7128d5d1...24d2ed53d)`,
    de_DE: `SearXNG auf 2026.12.12 aktualisiert.

- Die Brave-Websuche ist jetzt standardmäßig deaktiviert, da ihre Ergebnisse über Weiterleitungs-URLs verlinken. Sie können sie in den SearXNG-Einstellungen wieder aktivieren.
- Korrekturen für die Suchmaschinen DuckDuckGo, Google, Startpage, Yandex und Mwmbl; Anfragen des Bild-Proxys hängen nicht mehr bei Servern, die nie antworten.
- Neue Suchmaschinen (standardmäßig deaktiviert): NuGet, Purili, Authentic und ecosyste.ms

[Alle Upstream-Änderungen](https://github.com/searxng/searxng/compare/a7128d5d1...24d2ed53d)`,
    pl_PL: `Zaktualizowano SearXNG do wersji 2026.12.12.

- Wyszukiwanie internetowe Brave jest teraz domyślnie wyłączone, ponieważ jego wyniki prowadzą przez adresy przekierowujące. Można je ponownie włączyć w preferencjach SearXNG.
- Poprawki wyszukiwarek DuckDuckGo, Google, Startpage, Yandex i Mwmbl; żądania proxy obrazów nie zawieszają się już na serwerach, które nigdy nie odpowiadają.
- Nowe wyszukiwarki (domyślnie wyłączone): NuGet, Purili, Authentic i ecosyste.ms

[Wszystkie zmiany upstream](https://github.com/searxng/searxng/compare/a7128d5d1...24d2ed53d)`,
    fr_FR: `SearXNG mis à jour vers 2026.12.12.

- La recherche web Brave est désormais désactivée par défaut, car ses résultats passent par des URL de redirection. Vous pouvez la réactiver dans les préférences de SearXNG.
- Corrections pour les moteurs DuckDuckGo, Google, Startpage, Yandex et Mwmbl ; les requêtes du proxy d'images ne restent plus bloquées sur des serveurs qui ne répondent jamais.
- Nouveaux moteurs (désactivés par défaut) : NuGet, Purili, Authentic et ecosyste.ms

[Tous les changements upstream](https://github.com/searxng/searxng/compare/a7128d5d1...24d2ed53d)`,
  },
  migrations: {
    up: async () => {},
    down: IMPOSSIBLE,
  },
})
