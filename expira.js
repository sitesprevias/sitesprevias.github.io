/* Validade das prévias.
   Cada prévia fica no ar até a data abaixo (horário de Brasília).
   Pra reativar uma prévia, é só mudar a data dela. Pra nunca expirar, apague a linha.
   Prévia que não está na lista não expira. */
(function () {
  var VALIDADE = {
    "sunsaki": "2027-01-03T12:00:00-03:00",
    "noru-sushi": "2027-01-03T12:00:00-03:00",
    "pao-recheado": "2027-01-03T12:00:00-03:00",
    "world-magic-burger": "2027-01-03T12:00:00-03:00",
    "the-seven-burguer": "2027-01-03T12:00:00-03:00",
    "royal-burger": "2027-01-03T12:00:00-03:00",
    "389-burger": "2027-01-03T12:00:00-03:00",
    "zaru-sushi": "2027-01-03T12:00:00-03:00",
    "samurai-sushi": "2027-01-03T12:00:00-03:00",
    "sushi-em-ksa": "2027-01-03T12:00:00-03:00",
    "mizzo-sushi": "2027-01-03T12:00:00-03:00",
    "wrap-roll-sushi": "2027-01-03T12:00:00-03:00",
    "bulls-carne-e-ponto": "2027-01-03T12:00:00-03:00",
    "reds-burguer": "2027-01-03T12:00:00-03:00",
    // Foster's Burger (modelo motion), envio 31/12
    "fosters-burger": "2027-01-03T12:00:00-03:00",
    // Sōdai Sushi, versão com fotos: fechada a pedido do Victor em 31/12 (a versão motion continua no ar)
    "sodai-sushi": "2026-12-31T01:50:00-03:00",
    // Bonita Layssa Laner (Ceilândia), envio adiado, previsto 02/01
    "bonita-layssa-laner": "2027-01-05T12:00:00-03:00",
    // Dingo Barber (Limeira-SP), envio 29/12
    "dingo-barber": "2027-01-01T12:00:00-03:00",
    // Avenida Potiguar, envio 28/12
    "tech-cell-recanto": "2026-12-31T14:00:00-03:00",
    "otica-exclusiva-recanto": "2026-12-31T14:00:00-03:00",
    "oticas-imperatriz-recanto": "2026-12-31T14:00:00-03:00",
    "closet-majohn": "2026-12-31T14:00:00-03:00",
    "hoomau-store-recanto": "2026-12-31T14:00:00-03:00",
    "alo-digitall": "2026-12-31T14:00:00-03:00",
    "agropets-recanto": "2026-12-31T14:00:00-03:00",
    "moveis-potiguar": "2026-12-31T14:00:00-03:00",
    "barbearia-5370": "2026-12-31T14:00:00-03:00",
    "super-10-confeccoes": "2026-12-31T14:00:00-03:00",
    "adega-abduzion": "2026-12-31T14:00:00-03:00",
    "claudia-coiffeur": "2026-12-31T14:00:00-03:00",
    "life-pratas": "2026-12-31T14:00:00-03:00",
    "point-do-peixe": "2026-12-31T14:00:00-03:00",
    "agroshop-vet": "2026-12-31T14:00:00-03:00",
    "piff-paff-bar": "2026-12-31T14:00:00-03:00",
    "barbearia-mustafa": "2026-12-31T14:00:00-03:00",
    "barbearia-bacana": "2026-12-31T14:00:00-03:00",
    "distribuidora-no-grau": "2026-12-31T14:00:00-03:00",
    "barbearia-los-brabos": "2026-12-31T14:00:00-03:00",
    "tok-cell-recanto": "2026-12-31T14:00:00-03:00",
    "kessia-sales-nails": "2027-01-01T18:00:00-03:00",
    "venha-sorrir": "2027-01-01T18:00:00-03:00",
    "brave-pilates": "2027-01-01T18:00:00-03:00",
    "ct-power": "2027-01-01T18:00:00-03:00",
    "mariany-galvao": "2027-01-01T18:00:00-03:00",
    "thamires-cosmeticos": "2027-01-01T18:00:00-03:00",
    "studio-leticia-modesto": "2027-01-01T18:00:00-03:00",
    "studio-lorranne-vitoria": "2027-01-01T18:00:00-03:00",
    "otica-premium-recanto": "2027-01-01T18:00:00-03:00",
    "js-acabamentos": "2027-01-01T18:00:00-03:00",
    "bakana-acai": "2027-01-02T18:00:00-03:00",
    "gemeas-da-beleza": "2027-01-02T18:00:00-03:00",
    "artcopy-papelaria": "2027-01-02T18:00:00-03:00",
    "t2-papelaria": "2027-01-02T18:00:00-03:00",
    "sula-esmalteria": "2027-01-02T18:00:00-03:00",
    "barbearia-estilos": "2026-12-31T16:07:00-03:00", // Victor, 30/12: fecha em 24h
    "amarelinha-embalagens": "2027-01-02T18:00:00-03:00",
    "mr-grill": "2027-01-02T18:00:00-03:00",
    "globo-celular": "2027-01-02T18:00:00-03:00",
    "the-ogro-store": "2027-01-02T18:00:00-03:00",
    "panela-velha": "2027-01-02T18:00:00-03:00",
    "studio-patricia-dantas": "2027-01-02T18:00:00-03:00",
    "hudson-barbearia": "2027-01-05T12:00:00-03:00",
    "fauna-brazil-vet": "2027-01-05T12:00:00-03:00",
    "mr-studio-miriam-ramos": "2027-01-05T12:00:00-03:00",
    "estudio-depiladona": "2027-01-05T12:00:00-03:00",
    "tauanne-lash": "2027-01-05T12:00:00-03:00",
    "arizon-barbearia": "2027-01-05T12:00:00-03:00",
    "salao-da-leude": "2027-01-05T12:00:00-03:00",
    "nobrega-solucoes-automotivas": "2027-01-08T12:00:00-03:00",
    "rodrigues-auto-center": "2027-01-05T12:00:00-03:00",
    "otica-generica-express": "2026-12-31T12:00:00-03:00", // envio a decidir pelo Victor (28/12)
    "oticas-komfort-taguatinga": "2026-12-31T12:00:00-03:00", // envio 28/12 de manhã
    "amor-da-celia": "2026-12-29T23:30:00-03:00", // envio 26/12 à noite
    // lote 24/12, envio 24/12 de manhã
    "barbearia-magalhaes": "2026-12-27T12:00:00-03:00",
    "fleury-barbearia": "2026-12-27T12:00:00-03:00",
    "esmalteria-rayane-barros": "2026-12-27T12:00:00-03:00",
    "studio-laura-batista": "2026-12-27T12:00:00-03:00",
    "espaco-thalyta-kellen": "2026-12-30T21:00:00-03:00",
    "studio-fran-pessoa": "2026-12-27T12:00:00-03:00",
    "darlla-keyse-beauty-studio": "2026-12-27T12:00:00-03:00",
    "karina-aguiar-estetica": "2026-12-27T12:00:00-03:00",
    "lennon-barber": "2026-12-27T12:00:00-03:00",
    "barbearia-patrono": "2026-12-27T12:00:00-03:00",
    // lote 26/12 (e reservas), envio 26/12 de manhã
    "theo-do-corte": "2026-12-29T14:00:00-03:00",
    "sabinos-barbearia": "2026-12-29T14:00:00-03:00",
    "amanda-santos-nails": "2026-12-29T14:00:00-03:00",
    "estudio-ana-aires": "2026-12-29T14:00:00-03:00",
    "flavia-santos-studio": "2026-12-29T14:00:00-03:00",
    "lus-estetica": "2026-12-29T14:00:00-03:00",
    "barbearia-black-white": "2026-12-29T14:00:00-03:00",
    "anna-falcao-estetica": "2026-12-29T14:00:00-03:00",
    "valuri-odontologia": "2026-12-29T14:00:00-03:00",
    "oticas-paguemenos": "2026-12-29T14:00:00-03:00",
    "otica-da-quebrada": "2026-12-29T14:00:00-03:00",
    "otica-lay-recanto": "2026-12-29T14:00:00-03:00",
    "michelle-marques": "2026-12-31T18:00:00-03:00", // follow-up 28/12
    "mil-fogos": "2026-12-29T14:00:00-03:00",
    "fabrica-do-corte": "2026-12-29T14:00:00-03:00",
    // lote 23/12 (misto, 15 + 4 reservas), envio 23/12 a partir das 8h
    "barbearia-faixa-preta": "2026-12-26T12:00:00-03:00",
    "barbearia-imperio-114": "2026-12-26T12:00:00-03:00",
    "belapele-estetica": "2026-12-26T12:00:00-03:00",
    "cariocax-beauty": "2026-12-29T14:00:00-03:00", // enviada em 26/12
    "edilene-machado-estetica": "2026-12-26T12:00:00-03:00",
    "estetica-requinte": "2026-12-26T12:00:00-03:00",
    "luana-sales-estetica-facial": "2026-12-26T12:00:00-03:00",
    "mary-help-cabeleireira": "2026-12-26T12:00:00-03:00",
    "mm-studio": "2026-12-29T14:00:00-03:00", // enviada em 26/12
    "rosy-montalvao-studio": "2026-12-26T12:00:00-03:00",
    "studio-anna-gomez": "2026-12-29T14:00:00-03:00", // enviada em 26/12
    "studio-az-irmas": "2026-12-26T12:00:00-03:00",
    "studio-barbearia-recanto": "2026-12-26T12:00:00-03:00",
    "studio-iasmim-rodrigues": "2026-12-26T12:00:00-03:00",
    "studio-lilian-carvalho": "2026-12-26T12:00:00-03:00",
    "studio-luana-cristina": "2026-12-26T12:00:00-03:00",
    "taliban-barber": "2026-12-26T12:00:00-03:00",
    "studio-paloma-rodrigues": "2026-12-26T12:00:00-03:00",
    "day-nail-designer": "2026-12-26T12:00:00-03:00",
    // Essence Odonto (Águas Claras), envio 22/12 à tarde
    "essence-odonto": "2026-12-25T18:00:00-03:00",
    // lote 22/12 (unhas) + 2 que sobraram do lote de cílios, envio previsto 22/12 à tarde
    "ana-sousa-nails": "2026-12-25T18:00:00-03:00",
    "enfermeira-das-unhas": "2026-12-25T18:00:00-03:00",
    "aline-rodrigues-unhas": "2026-12-25T18:00:00-03:00",
    "bellas-unhas-guara": "2026-12-25T18:00:00-03:00",
    "studio-juliana-marques": "2026-12-25T18:00:00-03:00",
    "luana-mota-studio": "2026-12-25T18:00:00-03:00",
    "espaco-camila-braga": "2026-12-25T18:00:00-03:00",
    "paula-thalia-unhas": "2026-12-25T18:00:00-03:00",
    "studio-karol-cilios": "2026-12-25T18:00:00-03:00",
    "patricia-costa-beauty-studio": "2026-12-25T18:00:00-03:00",
    // lote 18/12 (perto da Av. Governador, Vicente Pires), 1ª leva enviada 18/12 16h36-17h11
    "juliana-mega-hair-fera": "2026-12-25T18:00:00-03:00", // reativada 22/12 (follow-up)
    "studio-elizabete-miqueletti": "2026-12-25T18:00:00-03:00", // reativada 22/12 (follow-up)
    "barbearia-rassilan-du-corte": "2026-12-25T18:00:00-03:00", // reativada 22/12 (follow-up)
    "rosiana-costa-centro-estetico": "2026-12-25T18:00:00-03:00", // reativada 22/12 (follow-up)
    "evandro-hairdressers": "2026-12-25T18:00:00-03:00", // reativada 22/12 (follow-up)
    "todas-elas": "2026-12-25T18:00:00-03:00", // reativada 22/12 (follow-up)
    "magalha-barbearia": "2026-12-25T18:00:00-03:00", // reativada 22/12 (follow-up)
    "styllus-salao-e-barbearia": "2026-12-25T18:00:00-03:00", // reativada 22/12 (follow-up)
    "julia-moura-studio-de-beleza": "2026-12-25T18:00:00-03:00", // reativada 22/12 (follow-up)
    "barbearia-palhares": "2026-12-25T18:00:00-03:00", // reativada 22/12 (follow-up)
    "espaco-pet-e-gato": "2026-12-25T18:00:00-03:00", // reativada 22/12 (follow-up)
    "blend-beauty-hair": "2026-12-26T18:00:00-03:00", // reativada 23/12 (follow-up)
    "dumah-lash": "2026-12-26T18:00:00-03:00", // reativada 23/12 (follow-up)
    "agro-veterinaria-mundo-animal": "2026-12-26T18:00:00-03:00", // reativada 23/12 (follow-up)
    "esmalteria-imperio-elegance": "2026-12-26T18:00:00-03:00", // reativada 23/12 (follow-up)
    "studio-kzam-nails": "2026-12-23T18:00:00-03:00",
    "barbearia-florencio": "2026-12-26T18:00:00-03:00", // reativada 23/12 (follow-up)
    "movi-saude-e-bem-estar": "2026-12-26T18:00:00-03:00", // reativada 23/12 (follow-up)
    // lote 17/12 (Asa Norte, Asa Sul, Lago Sul, Lago Norte, Sobradinho II + DG Barbershop), envio 17/12 ~13h
    "dg-barbershop": "2026-12-29T18:00:00-03:00", // reativada 26/12 (follow-up)
    "antonio-barbearia": "2026-12-26T18:00:00-03:00", // reativada 23/12 (follow-up)
    "caraiva-barbearia": "2026-12-21T16:30:00-03:00",
    "procurados-barbearia": "2026-12-26T18:00:00-03:00", // reativada 23/12 (follow-up)
    "ohmem-barbearia": "2026-12-20T13:00:00-03:00",
    "barbearia-leozin-du-corte": "2026-12-26T18:00:00-03:00", // reativada 23/12 (follow-up)
    "barbearia-dn-cortes": "2026-12-26T18:00:00-03:00", // reativada 23/12 (follow-up)
    "barbearia-distrito-44": "2026-12-29T18:00:00-03:00", // reativada 26/12 (follow-up)
    "barbearia-do-carlos": "2026-12-25T18:00:00-03:00", // reativada 22/12 (follow-up)
    "barbearia-shaolin": "2026-12-20T13:00:00-03:00",
    "andre-elite-barber-shop": "2026-12-29T18:00:00-03:00", // reativada 26/12 (follow-up)
    "maria-fashion-salao": "2026-12-29T18:00:00-03:00", // reativada 26/12 (follow-up)
    "rose-paz-conceito-de-beleza": "2026-12-29T18:00:00-03:00", // reativada 26/12 (follow-up)
    "studio-classe-a": "2026-12-29T18:00:00-03:00", // reativada 26/12 (follow-up)
    "meire-reis-momento-de-beleza": "2026-12-31T18:00:00-03:00", // follow-up 28/12
    "the-beauty-spa": "2026-12-29T18:00:00-03:00", // reativada 26/12 (follow-up)
    "lilih-salao-e-esmalteria": "2026-12-29T18:00:00-03:00", // reativada 26/12 (follow-up)
    "dimaria-fashion-hair": "2026-12-31T18:00:00-03:00", // follow-up 28/12
    "studio-fabiana-rodrigues": "2026-12-25T18:00:00-03:00", // reativada 22/12 (follow-up)
    "helo-ferreira-cabeleireira": "2026-12-25T18:00:00-03:00", // reativada 22/12 (follow-up)
    "espaco-88-barbearia": "2026-12-26T18:00:00-03:00", // reativada 23/12 (follow-up)
    // Barbearia Prates (Padre Bernardo-GO), envio 16/12 22h57
    "barbearia-prates": "2026-12-19T23:00:00-03:00",
    // lote 16/12 (Candangolândia, Arniqueira, Sol Nascente, Varjão, Jardim Botânico, Estrutural, Vila Planalto), envio 16/12 à tarde
    "premium-barber-shop-taguatinga": "2026-12-19T15:00:00-03:00",
    "paula-lopes-studio-hair": "2026-12-19T15:00:00-03:00",
    "adelma-veras-hair": "2026-12-19T15:00:00-03:00",
    "eg-barbearia": "2026-12-29T18:00:00-03:00", // reativada 26/12 (follow-up)
    "mv-barbershop": "2026-12-29T18:00:00-03:00", // reativada 26/12 (follow-up)
    "barbatum-barbearia": "2026-12-19T15:00:00-03:00",
    "premium-barbearia-arniqueira": "2026-12-19T15:00:00-03:00",
    "barbearia-borges": "2026-12-19T15:00:00-03:00",
    "barao-barbearia": "2026-12-19T15:00:00-03:00",
    "barbearia-old-cutz": "2026-12-19T15:00:00-03:00",
    "barbearia-jk-jardim-botanico": "2026-12-19T15:00:00-03:00",
    "jb-barbearia": "2026-12-19T15:00:00-03:00",
    "dora-brandao-beauty": "2026-12-19T15:00:00-03:00",
    "fran-beleza": "2026-12-19T15:00:00-03:00",
    "studio-maribella": "2026-12-19T15:00:00-03:00",
    "oficina-do-aplique": "2026-12-30T21:00:00-03:00",
    "studio-lari-cavalcante": "2026-12-19T15:00:00-03:00",
    "salao-vania-souza": "2026-12-19T15:00:00-03:00",
    "irmao-cabeleireiro": "2026-12-19T15:00:00-03:00",
    "estacoes-vm": "2026-12-19T15:00:00-03:00",
    "flavia-mendes-lash": "2026-12-19T15:00:00-03:00",
    "magna-santos": "2026-12-19T15:00:00-03:00",
    "salao-susyhair": "2026-12-19T15:00:00-03:00",
    "power-black-barbearia": "2026-12-19T15:00:00-03:00",
    "studio-vip-candangolandia": "2026-12-26T18:00:00-03:00", // reativada 23/12 (follow-up)
    // lote 20/12 (cílios/sobrancelha), enviados 21/12 13h24-14h09
    "cilios-day-dantas": "2026-12-24T14:10:00-03:00",
    "studio-mara-cilios": "2026-12-24T14:10:00-03:00",
    "lorrana-duarte-beauty": "2026-12-24T14:10:00-03:00",
    "bem-estar-depilacao": "2026-12-24T14:10:00-03:00",
    "daiane-freire-beauty": "2026-12-24T14:10:00-03:00",
    "studio-layra-marta": "2026-12-24T14:10:00-03:00",
    "sonia-instituto-sobrancelhas": "2026-12-24T14:10:00-03:00",
    "milena-maia-sobrancelhas": "2026-12-24T14:10:00-03:00",
    "adriana-santos-sobrancelhas": "2026-12-24T14:10:00-03:00",
    "studio-anna-grieco": "2026-12-24T14:10:00-03:00",
    // lote 15/12 (Brazlândia), envio programado 15/12 8h
    "barbearia-brazlandia": "2026-12-18T08:00:00-03:00",
    "rochas-barbershop": "2026-12-18T08:00:00-03:00",
    "barbearia-edward": "2026-12-18T08:00:00-03:00",
    "bernabeu-barbearia": "2026-12-18T08:00:00-03:00",
    "jp-barbearia-brazlandia": "2026-12-18T08:00:00-03:00",
    "barber-ponto-chick": "2026-12-30T21:00:00-03:00", // reativada 26/12 (follow-up)
    "barbearia-kings-brazlandia": "2026-12-18T08:00:00-03:00",
    "barbearia-markosbraz": "2026-12-18T08:00:00-03:00",
    "barbearia-do-diego": "2026-12-18T08:00:00-03:00",
    "tenynho-barber": "2026-12-18T08:00:00-03:00",
    "premium-beauty-concept": "2026-12-18T08:00:00-03:00",
    "hair-thay": "2026-12-18T08:00:00-03:00",
    "kamilla-lopes-studio": "2026-12-18T08:00:00-03:00",
    "studio-erica-oliveira": "2026-12-18T08:00:00-03:00",
    "studio-karina-lopes": "2026-12-18T08:00:00-03:00",
    "depileve-depilacao": "2026-12-18T08:00:00-03:00",
    "estudio-daniela-rodrigues": "2026-12-18T08:00:00-03:00",
    "salao-espaco-vip": "2026-12-18T08:00:00-03:00",
    "salao-do-denir": "2026-12-18T08:00:00-03:00",
    "leticia-castro-estudio": "2026-12-18T08:00:00-03:00",
    "studio-glenda-cristina": "2026-12-18T08:00:00-03:00",
    // lote 14/12 (Paranoá e Itapoã), envio 14/12 à tarde
    "espaco-da-beleza-paranoa": "2026-12-17T15:00:00-03:00",
    "darling-terapia-de-beleza": "2026-12-17T15:00:00-03:00",
    "simone-alves-cabeleireiros": "2026-12-17T15:00:00-03:00",
    "barbearia-feijas": "2026-12-17T15:00:00-03:00",
    "barbearia-trato-fino": "2026-12-17T15:00:00-03:00",
    "imperador-barbershop": "2026-12-17T15:00:00-03:00",
    "barbearia-amorim": "2026-12-17T15:00:00-03:00",
    "barbearia-retro-92": "2026-12-17T15:00:00-03:00",
    "barbearia-henrique-du-corte": "2026-12-17T15:00:00-03:00",
    "barbearia-la-classe": "2026-12-17T15:00:00-03:00",
    "barbearia-executiva-itapoa": "2026-12-17T15:00:00-03:00",
    "barbearia-distrito-061": "2026-12-17T15:00:00-03:00",
    "barbearia-brooklyn-xxi": "2026-12-17T15:00:00-03:00",
    "barbearia-alfa-itapoa": "2026-12-17T15:00:00-03:00",
    "tingo-barber-shop": "2026-12-22T16:50:00-03:00",
    "studio-ja-paranoa": "2026-12-17T15:00:00-03:00",
    "lindo-espaco-de-beleza": "2026-12-17T15:00:00-03:00",
    "ef-beauty-saloon": "2026-12-17T15:00:00-03:00",
    "daiane-souza-hair": "2026-12-17T15:00:00-03:00",
    "jc-joelma-cristina-studio-beauty": "2026-12-23T21:00:00-03:00",
    "belas-unhas-e-depilacao": "2026-12-17T15:00:00-03:00",
    "ingrid-cristina-hair": "2026-12-17T15:00:00-03:00",
    "studio-emilly-itapoa": "2026-12-17T15:00:00-03:00",
    // lote 13/12-B (Planaltina e São Sebastião), envio 13/12 à tarde
    "rei-barbearia-arapoanga": "2026-12-16T21:00:00-03:00",
    "barbearia-hollywood-planaltina": "2026-12-16T19:00:00-03:00",
    "fox-barber-planaltina": "2026-12-16T19:00:00-03:00",
    "barbearia-mabruck": "2026-12-16T19:00:00-03:00",
    "barbearia-mr-marinho": "2026-12-16T19:00:00-03:00",
    "don-lukas-barbearia": "2026-12-16T19:00:00-03:00",
    "studio-mirlene-marsil": "2026-12-16T19:00:00-03:00",
    "espaco-de-beleza-andreia-assuncao": "2026-12-16T19:00:00-03:00",
    "studio-maria-nilde": "2026-12-16T19:00:00-03:00",
    "studio-jaque-procopio": "2026-12-16T19:00:00-03:00",
    "vana-flor-salao-de-beleza": "2026-12-16T19:00:00-03:00",
    // lote 12/12 (Riacho Fundo e Núcleo Bandeirante), envio 12/12 à tarde
    "mr-moura-barbearia": "2026-12-15T17:00:00-03:00",
    "barbearia-felipe-martins": "2026-12-15T17:00:00-03:00",
    "barbearia-entre-amigos": "2026-12-15T17:00:00-03:00",
    "barbearia-reobote": "2026-12-15T17:00:00-03:00",
    "kingsmen-barbearia": "2026-12-15T17:00:00-03:00",
    "barbearia-santo-corte": "2026-12-15T17:00:00-03:00",
    "lucas-alves-salao-e-barbearia": "2026-12-15T17:00:00-03:00",
    "studio-espaco-da-beleza": "2026-12-15T17:00:00-03:00",
    "linda-flor-studio": "2026-12-15T17:00:00-03:00",
    "studio-maria-bonita": "2026-12-15T17:00:00-03:00",
    "espaco-da-beleza-benvina-anjos": "2026-12-15T17:00:00-03:00",
    "studio-leonardo-alves": "2026-12-15T17:00:00-03:00",
    "eucilene-kamimura": "2026-12-30T21:00:00-03:00", // reativada 26/12 (follow-up)
    "studio-jessica-cunha": "2026-12-15T17:00:00-03:00",
    "dra-nayara-moema-beauty-clinic": "2026-12-15T17:00:00-03:00",
    "estetica-carla-medeiros": "2026-12-26T21:00:00-03:00",
    "rafas-barber-club": "2026-12-25T11:00:00-03:00",
    "boiserie-depilacao-e-estetica": "2026-12-15T17:00:00-03:00",
    "milu-moda-fitness": "2026-12-15T17:00:00-03:00",
    "wr-moda-masculina": "2026-12-15T17:00:00-03:00",
    "wsb-store": "2026-12-15T17:00:00-03:00",
    "rariane-lima-nutricionista": "2026-12-15T17:30:00-03:00",
    "renato-alves-tattoo-studio": "2026-12-15T17:30:00-03:00",
    // Lote 13/12 (Cruzeiro, Sudoeste, Octogonal, SIA): envio 13/12
    "armonizzare-clinica-de-estetica": "2026-12-16T17:00:00-03:00",
    "barbearia-bahia": "2026-12-16T17:00:00-03:00",
    "barbearia-do-gringo": "2026-12-16T17:00:00-03:00",
    "barbearia-matheus-lucian": "2026-12-16T17:00:00-03:00",
    "barbearia-nunes-sudoeste": "2026-12-16T17:00:00-03:00",
    "barbearia-pai-dos-cortes": "2026-12-16T17:00:00-03:00",
    "barbearia-viena": "2026-12-16T17:00:00-03:00",
    "brecho-lavo-ta-nova": "2026-12-30T21:00:00-03:00", // reativada 26/12 (follow-up)
    "brecho-lavo-ilustrativo": "2026-12-30T21:00:00-03:00", // versão para a Márcia (27/12)
    "brecho-lavo-enxuto": "2026-12-30T21:00:00-03:00", // versão para a Márcia (27/12)
    "clinica-blu-estetica": "2026-12-16T17:00:00-03:00",
    "clinica-dra-fernanda-alves": "2026-12-16T17:00:00-03:00",
    "clinica-elegance-estetica": "2026-12-16T17:00:00-03:00",
    "estetica-via-sante": "2026-12-16T17:00:00-03:00",
    "karen-nascimento-estetica": "2026-12-16T17:00:00-03:00",
    "lane-nails-studio": "2026-12-16T17:00:00-03:00",
    "melissa-lima-studio-beauty": "2026-12-16T17:00:00-03:00",
    "salao-belezaville": "2026-12-16T17:00:00-03:00",
    "studio-300": "2026-12-16T17:00:00-03:00",
    "studio-vanessa-alexandre-unhas": "2026-12-16T17:00:00-03:00",
    "tatiana-chaves-sobrancelhas": "2026-12-16T17:00:00-03:00",
    "wellinson-barbearia": "2026-12-16T17:00:00-03:00",
    // Óticas Ohana (Recanto das Emas), envio previsto 09/12 de manhã
    "otica-ohana": "2026-12-12T09:00:00-03:00",
    "otica-ohana-v2": "2026-12-30T21:00:00-03:00", // reativada 26/12 (follow-up)
    "jhessy-nails": "2026-12-19T16:20:00-03:00", // Victor pediu fechar em 19/12 16h18 (ela já viu pelo Instagram)
    // JGCM Cirurgiões-Dentistas, envio programado pelo Victor 09/12 de manhã
    "jgcm-cirurgioes-dentistas": "2026-12-12T12:00:00-03:00",
    // lote 08/12 (Santa Maria), enviadas 08/12 ~17h
    "sophistique-estetica-e-beleza": "2026-12-11T17:00:00-03:00",
    "barbearia-sete-passos": "2026-12-11T17:00:00-03:00",
    "stillus-barber-shop": "2026-12-11T17:00:00-03:00",
    "perceus-barbearia": "2026-12-11T17:00:00-03:00",
    "barbearia-the-wallkers": "2026-12-11T17:00:00-03:00",
    "el-matcho-barbearia": "2026-12-11T17:00:00-03:00",
    "ellos-cabeleireiros": "2026-12-11T17:00:00-03:00",
    "studio-larissa-ferreira-hair": "2026-12-11T17:00:00-03:00",
    "anne-estetica-e-saude": "2026-12-11T17:00:00-03:00",
    "sanglard-beauty-clinic": "2026-12-11T17:00:00-03:00",
    "lu-boutique": "2026-12-11T17:00:00-03:00",
    "larissa-ferreira-moda-modesta": "2026-12-11T17:00:00-03:00",
    // BARBEARIA PH (Taguatinga Norte), refeita no modelo 1 e reenviada 22/12
    "barbearia-ph": "2026-12-25T17:00:00-03:00",
    // lote 03/12 tarde (Taguatinga/Ceilândia), enviadas 03/12 ~15h45
    "barbearia-paiva": "2026-12-06T16:00:00-03:00",
    "barbearia-studio-gouveia": "2026-12-06T16:00:00-03:00",
    "barbearia-do-leo": "2026-12-06T16:00:00-03:00",
    "senhor-navalha": "2026-12-06T16:00:00-03:00",
    "barbearia-wolfmens": "2026-12-06T16:00:00-03:00",
    "barbearia-mr-maximus": "2026-12-06T16:00:00-03:00",
    // Barbearia Aurum (correção do link enviado por outro chat), enviada 03/12 ~14h45
    "barbearia-aurum": "2026-12-06T15:00:00-03:00",
    // lote 03/12 (Recanto das Emas, Feira Mix SIA), enviadas 03/12 ~13h30
    "barbearia-brenno": "2026-12-06T14:00:00-03:00",
    "barber-beer-club": "2026-12-06T14:00:00-03:00",
    "sr-imperio-da-beleza": "2026-12-06T14:00:00-03:00",
    "amora-kids": "2026-12-09T15:35:00-03:00",
    "fofoletes-baby-kids": "2026-12-06T14:00:00-03:00",
    "fama-music": "2026-12-11T16:00:00-03:00", // reativada 08/12: respondeu ao follow-up
    // enviadas antes de 01/12: 72h contadas a partir de 01/12
    "barbearia-aguas-claras": "2026-12-04T20:00:00-03:00",
    "barbearia-brasil": "2026-12-04T20:00:00-03:00",
    "barbearia-brasil-prime": "2026-12-04T20:00:00-03:00",
    "barbearia-costta": "2026-12-04T20:00:00-03:00",
    "barbearia-do-black": "2026-12-04T20:00:00-03:00",
    "barbearia-do-ze": "2026-12-04T20:00:00-03:00",
    "barbearia-dos-amigos": "2026-12-04T20:00:00-03:00",
    "barbearia-falcao": "2026-12-04T20:00:00-03:00",
    "barbearia-firas": "2026-12-04T20:00:00-03:00",
    "barbearia-jp": "2026-12-04T20:00:00-03:00",
    "barbearia-london-club": "2026-12-04T20:00:00-03:00",
    "barbearia-tio-marcos": "2026-12-01T18:00:00-03:00", // tirada do ar a pedido do Victor (lead respondeu)
    "cappola": "2026-12-04T20:00:00-03:00",
    "d-barber": "2026-12-04T20:00:00-03:00",
    "dr-barbershop": "2026-12-04T20:00:00-03:00",
    "el-patron-316": "2026-12-04T20:00:00-03:00",
    "guga-barber": "2026-12-04T20:00:00-03:00",
    "lone-wolf": "2026-12-04T20:00:00-03:00",
    "mathaus": "2026-12-04T20:00:00-03:00",
    "novo-seculo": "2026-12-04T20:00:00-03:00",
    "rafinha-barbershop": "2026-12-04T20:00:00-03:00",
    "ricos-barbearia": "2026-12-04T20:00:00-03:00",
    "sim-senhor-barbearia": "2026-12-04T20:00:00-03:00",
    "stilo-jhow-barbearia": "2026-12-04T20:00:00-03:00",
    "velha-historia": "2026-12-04T20:00:00-03:00",
    // enviadas em 01/12 às 15:55
    "barbearia-edelson-costa": "2026-12-04T16:00:00-03:00",
    "barbearia-santomen": "2026-12-04T16:00:00-03:00",
    "clemente-barber-studio": "2026-12-04T16:00:00-03:00",
    "elite-coiffeur": "2026-12-04T16:00:00-03:00",
    "garage-barber-shop": "2026-12-04T16:00:00-03:00",
    "irlan-barber": "2026-12-04T16:00:00-03:00",
    "jair-cabeleireiros": "2026-12-04T16:00:00-03:00",
    "jhonny-bravo": "2026-12-04T16:00:00-03:00",
    "langamer-barber": "2026-12-04T16:00:00-03:00",
    "luis-lima-concept-hair": "2026-12-04T16:00:00-03:00",
    "mr-barber": "2026-12-04T16:00:00-03:00",
    // salões e estética, enviados em 01/12 à noite
    "studio-silvana-barros": "2026-12-04T20:00:00-03:00",
    "studio-priscila-sodre": "2026-12-04T20:00:00-03:00",
    "beleza-clara": "2026-12-04T20:00:00-03:00",
    "studio-lw-oliveira": "2026-12-04T20:00:00-03:00",
    "victoria-cardoso-estetica": "2026-12-04T20:00:00-03:00",
    "cristiane-chaveiro-estetica": "2026-12-04T20:00:00-03:00",
    "estilo-diva": "2026-12-04T20:00:00-03:00",
    "vips-beleza-estetica": "2026-12-04T20:00:00-03:00",
    "lina-estetica": "2026-12-04T20:00:00-03:00",
    "petalas-esmalteria": "2026-12-04T20:00:00-03:00",
    // empresa de crédito (protótipo): ajustar pra envio + 72h quando mandar
    "mr-promotora-de-credito": "2026-12-05T20:00:00-03:00",
    // euro-barber: em negociação, não expira
    // lote 02/12 (Gama e Sobradinho): enviadas 02/12 à tarde, 72h
    "studio-ketlyn-boaventura": "2026-12-05T16:00:00-03:00",
    "studio-jessika-torres": "2026-12-05T16:00:00-03:00",
    "espaco-gama-unhas-e-estetica": "2026-12-05T16:00:00-03:00",
    "salao-maranata": "2026-12-05T16:00:00-03:00",
    "studio-dio-fernandes": "2026-12-05T16:00:00-03:00",
    "barbearia-ewerton-sousa": "2026-12-05T16:00:00-03:00",
    "barbearia-miragem": "2026-12-05T16:00:00-03:00",
    "barbearia-espaco-rota-020": "2026-12-05T16:00:00-03:00",
    "talison-barbearia": "2026-12-05T16:00:00-03:00",
    "barbearia-mineiro": "2026-12-05T16:00:00-03:00",
    // avulso 02/12: data provisória (72h a partir de agora); ajustar para envio+72h quando a mensagem sair
    "barbearia-nogueira": "2026-12-05T19:00:00-03:00",
    // lote 02/12 noite (Jarvis): data provisória, ajustar para envio+72h
    "studio-wandersom-matos": "2026-12-25T12:00:00-03:00", // no máximo 72h (Victor, 22/12)
    "felipe-santana-barber": "2026-12-05T20:00:00-03:00",
    "vania-castro-hair": "2026-12-05T20:00:00-03:00",
    "estudio-vik-bitar": "2026-12-05T20:00:00-03:00",
    "luisa-esteves-makeup": "2026-12-05T20:00:00-03:00",
  };

  var partes = location.pathname.split("/").filter(Boolean);
  var slug = partes[partes.length - 1] === "index.html" ? partes[partes.length - 2] : partes[partes.length - 1];
  if (/[?&]portfolio\b/.test(location.search)) return; // aberta pelo portfólio do Victor: não expira
  if (!slug || !VALIDADE[slug]) return;
  var fim = new Date(VALIDADE[slug]).getTime();
  if (isNaN(fim)) return;
  var resta = fim - Date.now();
  var doc = document.documentElement;

  function css(txt) {
    var s = document.createElement("style");
    s.textContent = txt;
    (document.head || doc).appendChild(s);
  }
  function quandoPronto(fn) {
    if (document.readyState !== "loading") fn();
    else document.addEventListener("DOMContentLoaded", fn);
  }

  if (resta <= 0) {
    doc.className += " previa-expirada";
    css(
      "html.previa-expirada,html.previa-expirada body{overflow:hidden!important;height:100%}" +
      "html.previa-expirada body>*:not(#px-tela){display:none!important}" +
      "html.previa-expirada body::before,html.previa-expirada body::after{display:none!important}" +
      "#px-tela{position:fixed;inset:0;z-index:2147483647;display:flex;align-items:center;justify-content:center;padding:24px;" +
      "background:radial-gradient(120% 80% at 50% 0%,#24201a 0%,#0d0c0b 60%,#070707 100%);color:#efe9df;" +
      "font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;text-align:center}" +
      "#px-tela .px-box{max-width:420px;width:100%}" +
      "#px-tela .px-ico{width:64px;height:64px;margin:0 auto 22px;border-radius:50%;border:1px solid rgba(201,162,92,.45);display:flex;align-items:center;justify-content:center;color:#c9a25c}" +
      "#px-tela .px-tag{font-size:11px;letter-spacing:.22em;text-transform:uppercase;color:#c9a25c;margin:0 0 12px}" +
      "#px-tela h1{font-family:Georgia,'Times New Roman',serif;font-weight:400;font-size:30px;line-height:1.2;margin:0 0 14px;color:#fff}" +
      "#px-tela p{font-size:15.5px;line-height:1.6;color:#bdb5a8;margin:0 0 12px}" +
      "#px-tela .px-nome{color:#efe9df;font-weight:600}" +
      "#px-tela .px-cta{margin-top:26px;padding:16px 18px;border-radius:14px;border:1px solid rgba(201,162,92,.35);background:rgba(201,162,92,.08);font-size:15px;line-height:1.5;color:#efe9df}" +
      "#px-tela .px-cta b{color:#d8b674}"
    );
    quandoPronto(function () {
      var t = document.createElement("div");
      t.id = "px-tela";
      t.innerHTML =
        '<div class="px-box">' +
        '<div class="px-ico"><svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2h12M6 22h12M7 2v4.5a5 5 0 0 0 2.2 4.1L12 12l2.8 1.4A5 5 0 0 1 17 17.5V22M17 2v4.5a5 5 0 0 1-2.2 4.1L12 12l-2.8 1.4A5 5 0 0 0 7 17.5V22"/></svg></div>' +
        '<p class="px-tag">Prévia encerrada</p>' +
        "<h1>Esta prévia expirou</h1>" +
        '<p>O site de demonstração da <span class="px-nome"></span> ficou disponível por 72 horas e saiu do ar.</p>' +
        '<div class="px-cta">Quer ver de novo ou colocar o site no ar?<br><b>Responda a mensagem do Victor no WhatsApp</b> que ele reativa pra você.</div>' +
        "</div>";
      var nome = (document.title || "").split(/\s+[|·]\s+/)[0] || "sua barbearia";
      t.querySelector(".px-nome").textContent = nome;
      document.body.appendChild(t);
      document.title = "Prévia expirada · " + nome;
    });
    return;
  }

  // Ainda no ar: aviso discreto com o tempo restante
  var horas = Math.floor(resta / 3600000);
  var texto = horas >= 1
    ? "Prévia disponível por mais " + horas + (horas === 1 ? " hora" : " horas")
    : "Prévia disponível por menos de 1 hora";
  css(
    "#px-aviso{position:fixed;left:50%;top:84px;transform:translate(-50%,-12px);z-index:2147483646;opacity:0;" +
    "display:flex;align-items:center;gap:8px;max-width:calc(100% - 32px);padding:8px 10px 8px 14px;border-radius:999px;" +
    "background:rgba(14,13,12,.88);-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);border:1px solid rgba(201,162,92,.4);" +
    "color:#efe9df;font:500 13px/1.3 -apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;" +
    "box-shadow:0 10px 30px -8px rgba(0,0,0,.6);transition:opacity .5s,transform .5s;white-space:nowrap}" +
    "#px-aviso.px-on{opacity:1;transform:translate(-50%,0)}" +
    "#px-aviso i{width:7px;height:7px;border-radius:50%;background:#d8b674;flex:none;box-shadow:0 0 0 3px rgba(216,182,116,.2)}" +
    "#px-aviso button{all:unset;cursor:pointer;color:#9d968a;font-size:16px;line-height:1;padding:0 4px}"
  );
  quandoPronto(function () {
    var a = document.createElement("div");
    a.id = "px-aviso";
    a.setAttribute("role", "status");
    a.innerHTML = '<i></i><span></span><button type="button" aria-label="Fechar">×</button>';
    a.querySelector("span").textContent = texto;
    document.body.appendChild(a);
    function some() { a.classList.remove("px-on"); setTimeout(function () { a.remove(); }, 600); }
    a.querySelector("button").onclick = some;
    setTimeout(function () { a.classList.add("px-on"); }, 900);
    setTimeout(some, 9000);
    // se o tempo acabar com a página aberta, mostra a tela de expirada
    if (resta < 2147483647) setTimeout(function () { location.reload(); }, resta + 1000);
  });
})();
