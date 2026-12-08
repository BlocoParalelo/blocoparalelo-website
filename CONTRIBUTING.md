# Contribuindo / Contributing

Agradecemos o interesse em contribuir com o site institucional da **Bloco Paralelo**.

## Fluxo recomendado / Recommended workflow

1. Crie uma branch descritiva a partir da `main` (ex.: `feat/nova-secao`, `fix/contraste-tema`).
2. Siga o padrão de commits semânticos (`feat:`, `fix:`, `docs:`, `chore:`, `test:`).
3. Antes de abrir um Pull Request, execute localmente:

```bash
npm run typecheck
npm run lint
npm run format:check
npm test
npm run build
```

4. Não versione credenciais, tokens ou informações privadas.
