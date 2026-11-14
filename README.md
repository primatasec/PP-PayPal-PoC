Foram identificadas falhas no bundle de produção do PayPal (paypalobjects.com), especificamente no arquivo globalnav/js/main-CH85OB_2.js. O pacote inclui o DOMPurify 3.2.5, vulnerável ao CVE-2026-41238.

1. Bypass de Sanitizer (Medium): Através de Prototype Pollution (Object.prototype.tagNameCheck e attributeNameCheck), é possível burlar a sanitização e fazer com que payloads com event handlers (onfocus) sobrevivam na página live. A falha foi reportada como Medium (CVSS 6.9) pois não foi encontrado um gadget de poluição controlável pelo usuário para fechar a cadeia de XSS end-to-end.

2. Vazamento de CSP Nonce: O nonce da CSP (Content Security Policy) é acessível via IDL (document.querySelector('script[nonce]').nonce), enfraquecendo a defesa em profundidade (defense-in-depth).

3. Testado na página real do PayPal (produção). O relatório completo foi submetido ao programa de Bug Bounty no HackerOne sob o ID #4203697.

PoC created on 14/11/2026
