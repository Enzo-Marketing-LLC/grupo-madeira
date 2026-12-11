# Grupo Madeira

Sitio web de **Grupo Madeira** (https://grupomadeira.com). Proyecto de ENZO Marketing creado con [enzo-start](https://github.com/Enzo-Marketing-LLC/enzo-start) (nivel `astro-cms`).

- **Contexto para IA y desarrolladores:** [`CLAUDE.md`](CLAUDE.md)
- **Brief, mapa del sitio y decisiones:** [`docs/`](docs/)
- **Responsables:** Luis Alan (cuenta y, por ahora, desarrollo: revisa y aprueba los PR; después Josué)

## Inicio rápido

```bash
npm install
npm run dev
```

Abre http://localhost:4321. Para editar contenido con el panel: `npm run panel` y abre http://localhost:4321/keystatic.

## Cómo se trabaja

1. Crea un **issue** describiendo el cambio (hay plantillas).
2. Claude Code (o una persona) trabaja en una **rama** y abre un **pull request**.
3. Cloudflare publica una **vista previa** del PR y GitHub Actions corre build, enlaces rotos y Lighthouse.
4. Luis Alan **revisa y aprueba** (por ahora; después Josué). Merge a `main` → se publica solo.

## Publicación

Cloudflare Workers con integración Git (Workers Builds): cada push a `main` publica producción; cada PR genera una URL de vista previa.
Secretos (`CRM_API_KEY`, `CRM_INTAKE_URL`) en Cloudflare → Settings → Variables and secrets. Nunca en el repo.
