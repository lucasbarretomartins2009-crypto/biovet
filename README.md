# BioVet (demonstração)
Local: `python3 -m http.server 8000` e abra http://localhost:8000
GitHub Pages: suba a pasta para um repositório, Settings > Pages > branch main / root. (O arquivo _headers não é aplicado lá; use a meta CSP se necessário.)
Cloudflare Pages: conecte o repositório, sem build command, output directory `/`. O _headers é aplicado automaticamente.
Teste da CSP: DevTools > Console (erros "Refused to...") e Network. Ao adicionar mapa ou fontes externas, libere o domínio na CSP (frame-src, font-src).
