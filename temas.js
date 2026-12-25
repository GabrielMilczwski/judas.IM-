// Temas do jogo. Cada linha é "Palavra|dica". A dica só aparece para o impostor.
// Para criar um tema novo, copie um bloco, troque id, nome, icone e palavras.
const TEMAS = [
{ id: 'biblia', nome: 'Bíblico evangélico', icone: 'book-open', palavras: `
Moisés|liderança
Davi|coragem
Golias|tamanho
Noé|obediência
Sansão|força
Dalila|traição
Jonas|fuga
Daniel|oração
José do Egito|sonhos
Abraão|promessa
Isaque|filho
Jacó|irmãos
Sara|espera
Rute|lealdade
Ester|rainha
Salomão|sabedoria
Jó|paciência
Elias|profeta
Eliseu|sucessor
Josué|conquista
Gideão|poucos
Débora|juíza
Raabe|esconderijo
Neemias|reconstrução
Isaías|profecia
Adão|primeiro
Eva|escolha
Caim|inveja
Maria|mãe
João Batista|deserto
Pedro|pescador
Paulo|cartas
Judas Iscariotes|moedas
Tomé|dúvida
Zaqueu|altura
Lázaro|amigo
Marta e Maria|visita
Nicodemos|noite
Pilatos|decisão
Estêvão|mártir
Arca de Noé|animais
Torre de Babel|idiomas
Mar Vermelho|passagem
Dez Mandamentos|regras
Arca da Aliança|sagrado
Muralhas de Jericó|voltas
Cova dos leões|perigo
Fornalha ardente|calor
Sarça ardente|chamado
Maná|alimento
Jardim do Éden|começo
Dilúvio|água
Dez pragas do Egito|insistência
Belém|nascimento
Jerusalém|cidade
Rio Jordão|mergulho
Monte Sinai|altura
Nazaré|infância
Gólgota|sacrifício
Getsêmani|angústia
Filho pródigo|retorno
Bom samaritano|ajuda
Ovelha perdida|busca
Semeador|terra
Multiplicação dos pães|multidão
Água em vinho|festa
Andar sobre as águas|fé
Ressurreição|vitória
Santa Ceia|lembrança
Pentecostes|fogo
Armadura de Deus|proteção
Fruto do Espírito|caráter
Salmos|poesia
Provérbios|conselho
Gênesis|início
Apocalipse|final
Batismo nas águas|decisão
Dízimo|entrega
Jejum|renúncia
Vigília|madrugada
Escola Bíblica Dominical|aprendizado
Culto de jovens|sábado
Grupo de louvor|ensaio
Harpa Cristã|tradição
Célula|casa
Pastor|cuidado
Missionário|viagem
Púlpito|frente
Aleluia|alegria
Retiro de igreja|acampamento` },

{ id: 'futebol', nome: 'Futebol', icone: 'trophy', palavras: `
Pelé|rei
Neymar|drible
Messi|canhoto
Cristiano Ronaldo|vaidade
Ronaldinho Gaúcho|sorriso
Ronaldo Fenômeno|joelho
Romário|baixinho
Marta|rainha
Zico|ídolo
Mbappé|velocidade
Vinicius Júnior|dança
Kaká|elegância
Maradona|polêmica
Rogério Ceni|goleiro
Cafu|capitão
Flamengo|torcida
Corinthians|fiel
Palmeiras|verde
São Paulo|tricolor
Santos|praia
Vasco|navegador
Grêmio|sul
Internacional|vermelho
Cruzeiro|estrelas
Atlético Mineiro|ave
Botafogo|solitária
Fluminense|elite
Real Madrid|títulos
Barcelona|escola
Maracanã|templo
Copa do Mundo|quatro anos
Libertadores|continente
Pênalti|nervos
Impedimento|linha
Cartão vermelho|expulsão
VAR|revisão
Escanteio|canto
Goleiro|luvas
Gandula|beirada
Bicicleta|acrobacia
Gol contra|azar
Chuteira|calçado
Álbum de figurinhas|troca
7 a 1|trauma` },

{ id: 'filmes', nome: 'Filmes e séries', icone: 'clapperboard', palavras: `
Titanic|navio
Avatar|azul
Harry Potter|escola
O Senhor dos Anéis|jornada
Star Wars|espaço
Matrix|realidade
Jurassic Park|parque
Velozes e Furiosos|família
Tropa de Elite|polícia
Cidade de Deus|comunidade
O Auto da Compadecida|sertão
Minha Mãe é uma Peça|bobes
Central do Brasil|cartas
De Volta para o Futuro|carro
Forrest Gump|corrida
Gladiador|arena
Rocky|luta
Piratas do Caribe|mar
Indiana Jones|chapéu
Missão Impossível|agente
Crepúsculo|romance
Jogos Vorazes|sobrevivência
Barbie|rosa
Oppenheimer|ciência
Interestelar|tempo
Esqueceram de Mim|natal
Karatê Kid|treino
E.T.|visitante
King Kong|gigante
Stranger Things|crianças
La Casa de Papel|roubo
Round 6|jogo
Friends|sofá
Breaking Bad|química
Game of Thrones|trono
The Walking Dead|sobreviventes
Todo Mundo Odeia o Chris|adolescente
Chaves|vila
Eu, a Patroa e as Crianças|pai
The Office|trabalho
Wandinha|sombria
The Chosen|discípulos` },

{ id: 'famosos', nome: 'Famosos', icone: 'star', palavras: `
Silvio Santos|auditório
Faustão|domingo
Xuxa|infância
Luciano Huck|sábado
Ana Maria Braga|manhã
Rodrigo Faro|televisão
Celso Portiolli|programa
Eliana|loira
Ratinho|bigode
Fátima Bernardes|jornal
William Bonner|bancada
Galvão Bueno|voz
Tatá Werneck|humor
Fábio Porchat|piada
Paulo Gustavo|comédia
Whindersson Nunes|internet
Virginia Fonseca|influência
Felipe Neto|vídeos
Bruna Marquezine|novela
Fernanda Montenegro|talento
Wagner Moura|ator
Rodrigo Santoro|cinema
Gisele Bündchen|passarela
Ayrton Senna|velocidade
Rebeca Andrade|saltos
Rayssa Leal|rodinhas
Gabriel Medina|onda
Anderson Silva|luta
Oscar Schmidt|altura
Guga|raquete
Michael Jackson|passo
Elvis Presley|topete
Beyoncé|palco
Taylor Swift|turnê
Will Smith|carisma
Tom Cruise|ação
The Rock|músculos
Mr. Bean|silêncio
Oprah Winfrey|entrevista
Elon Musk|foguete
Steve Jobs|invenção
Albert Einstein|cabelo` },

{ id: 'anime', nome: 'Anime', icone: 'swords', palavras: `
Naruto|ninja
Dragon Ball|esferas
One Piece|tesouro
Pokémon|captura
Death Note|caderno
Attack on Titan|muralha
Demon Slayer|espada
Jujutsu Kaisen|maldição
My Hero Academia|escola
Bleach|almas
Hunter x Hunter|exame
Fullmetal Alchemist|irmãos
Cavaleiros do Zodíaco|armadura
Sailor Moon|lua
Sakura Card Captors|cartas
Yu-Gi-Oh!|duelo
Digimon|parceiro
Inuyasha|passado
Yu Yu Hakusho|detetive
One Punch Man|careca
Tokyo Ghoul|máscara
Haikyuu|quadra
Spy x Family|disfarce
Chainsaw Man|motor
Solo Leveling|nível
Blue Lock|egoísmo
Goku|fome
Vegeta|orgulho
Pikachu|amarelo
Luffy|chapéu
Zoro|direção
Sasuke|vingança
Kakashi|atraso
Itachi|segredo
Nezuko|bambu
Gojo|venda
Levi|limpeza
Tanjiro|olfato
Kamehameha|energia
Meu Amigo Totoro|floresta
A Viagem de Chihiro|banho
Mangá|leitura` },

{ id: 'kpop', nome: 'K-pop', icone: 'mic-vocal', palavras: `
BTS|sete
BLACKPINK|quatro
Stray Kids|produção
TWICE|nove
EXO|planeta
SEVENTEEN|muitos
NewJeans|jovens
LE SSERAFIM|destemidas
aespa|virtual
ITZY|confiança
Red Velvet|cor
BIGBANG|veteranos
Girls' Generation|geração
SHINee|brilho
Super Junior|pioneiros
ATEEZ|piratas
TXT|amanhã
ENHYPEN|competição
IVE|elegância
NCT|unidades
MAMAMOO|vocais
(G)I-DLE|compositora
PSY|viral
Jungkook|caçula
Jimin|dança
Suga|rap
RM|líder
J-Hope|esperança
Jin|mais velho
V|voz grave
Lisa|Tailândia
Jennie|moda
Rosé|loira
Jisoo|atriz
Dynamite|inglês
Butter|derreter
Gangnam Style|cavalo
Lightstick|luz
Photocard|coleção
Comeback|retorno
Fandom|união
Trainee|treino
Maknae|idade
Bias|favorito` },

{ id: 'musica', nome: 'Música', icone: 'music', palavras: `
Roberto Carlos|dezembro
Anitta|carioca
Ivete Sangalo|energia
Marília Mendonça|sofrência
Gusttavo Lima|sertanejo
Luan Santana|jovem
Zezé Di Camargo e Luciano|irmãos
Chitãozinho e Xororó|dupla
Jorge e Mateus|festa
Wesley Safadão|cabelo
Zeca Pagodinho|samba
Tim Maia|atraso
Raul Seixas|maluco
Legião Urbana|Brasília
Mamonas Assassinas|humor
Charlie Brown Jr.|skate
Caetano Veloso|baiano
Gilberto Gil|tropical
Djavan|poesia
Alcione|marrom
Aline Barros|louvor
Fernandinho|adoração
Gabriela Rocha|voz
Thalles Roberto|testemunho
Queen|plateia
The Beatles|quarteto
Coldplay|cores
Bruno Mars|dança
Rihanna|guarda-chuva
Shakira|quadril
Violão|cordas
Bateria|barulho
Sanfona|abraço
Pandeiro|roda
Piano|teclas
Forró|par
Funk|batida
Rock|guitarra
Karaokê|vergonha
Rock in Rio|multidão` },

{ id: 'marcas', nome: 'Marcas', icone: 'tag', palavras: `
Coca-Cola|gelada
McDonald's|arcos
Burger King|coroa
Nike|símbolo
Adidas|listras
Apple|mordida
Samsung|coreana
Google|pergunta
Amazon|entrega
Netflix|maratona
Disney|castelo
Lego|encaixe
Ferrari|vermelho
Fusca|antigo
Toyota|japonesa
Havaianas|pés
O Boticário|cheiro
Natura|revista
Nestlé|chocolate
Cacau Show|presente
Guaraná Antarctica|brasileiro
Red Bull|asas
Starbucks|copo
Nutella|avelã
Bombril|mil
Omo|sujeira
Havan|estátua
Magazine Luiza|liquidação
Casas Bahia|parcela
Mercado Livre|vendedor
Shopee|barato
iFood|fome
Uber|carona
Nubank|roxo
WhatsApp|mensagem
Instagram|foto
Spotify|fone
PlayStation|controle
Rolex|luxo
Tramontina|cozinha
Bic|escola
Ypê|limpeza` },

{ id: 'paises', nome: 'Cidades e países', icone: 'globe', palavras: `
Brasil|verde
Argentina|vizinho
Estados Unidos|estrelas
Japão|tecnologia
China|muralha
Itália|massa
França|perfume
Espanha|touro
Portugal|descobrimento
Alemanha|carros
Inglaterra|realeza
Egito|areia
Israel|sagrado
México|pimenta
Índia|especiarias
Austrália|ilha
Canadá|frio
Rússia|enorme
Coreia do Sul|séries
África do Sul|safári
Grécia|mitologia
Suíça|relógio
Holanda|flores
Jamaica|corrida
Rio de Janeiro|praia
São Paulo|trânsito
Salvador|ladeira
Brasília|política
Gramado|inverno
Fortaleza|jangada
Recife|pontes
Manaus|floresta
Curitiba|parques
Belo Horizonte|montanhas
Foz do Iguaçu|água
Fernando de Noronha|paraíso
Paris|torre
Nova York|táxi
Londres|chuva
Roma|império
Veneza|barco
Dubai|riqueza
Las Vegas|luzes
Orlando|parque` },

{ id: 'lugares', nome: 'Lugares', icone: 'map-pin', palavras: `
Aeroporto|despedida
Hospital|espera
Escola|sinal
Praia|areia
Shopping|escada
Supermercado|carrinho
Cinema|escuro
Igreja|silêncio
Padaria|cedo
Farmácia|receita
Academia|espelho
Salão de beleza|espelho
Banco|fila
Posto de gasolina|parada
Restaurante|cardápio
Hotel|chave
Zoológico|grade
Circo|lona
Parque de diversões|frio na barriga
Biblioteca|silêncio
Museu|antigo
Estádio|grito
Delegacia|depoimento
Prisão|grade
Cemitério|flores
Fazenda|cedo
Rodoviária|mala
Metrô|túnel
Elevador|constrangimento
Banheiro|privado
Cozinha|cheiro
Garagem|portão
Piscina|cloro
Acampamento|noite
Feira|grito
Lava-jato|espuma
Dentista|medo
Cartório|assinatura
Navio de cruzeiro|férias
Teatro|cortina
Oficina mecânica|graxa
Castelo|torre` },

{ id: 'retro', nome: 'Anos 80, 90 e 2000', icone: 'cassette-tape', palavras: `
Fita cassete|caneta
Videocassete|rebobinar
Disquete|salvar
Orkut|comunidades
MSN Messenger|status
Tamagotchi|cuidado
Game Boy|portátil
Super Nintendo|assoprar
Mega Drive|ouriço
Locadora|devolução
Orelhão|ficha
Lan house|hora
Internet discada|barulho
Celular tijolão|resistente
Walkman|caminhada
CD|brilho
Máquina de escrever|teclas
Câmera de filme|revelação
Pager|recado
TV de tubo|pesada
Pogobol|equilíbrio
Ioiô|corda
Pião|giro
Tazo|salgadinho
Bolinha de gude|chão
Aquaplay|botão
Genius|memória
Banco Imobiliário|dinheiro
Cubo mágico|cores
Boneca Susi|cabelo
Mola maluca|escada
Bambolê|cintura
Patins|rodas
Carta de papel|correio
Lista telefônica|grossa
Enciclopédia|coleção
Mimeógrafo|álcool
Castelo Rá-Tim-Bum|feitiço
TV Globinho|manhã
Pochete|cintura
Chiclete Ploc|figurinha
Power Rangers|cores` },

{ id: 'games', nome: 'Games', icone: 'gamepad-2', palavras: `
Minecraft|blocos
Free Fire|ilha
Fortnite|construção
Roblox|criação
GTA|cidade
Super Mario|encanador
Sonic|rápido
Zelda|princesa
Pac-Man|labirinto
Tetris|encaixe
Mortal Kombat|luta
Street Fighter|golpe
FIFA|futebol
Call of Duty|guerra
Counter-Strike|bomba
League of Legends|equipe
Valorant|agentes
Among Us|nave
Candy Crush|doce
Subway Surfers|trilho
Angry Birds|estilingue
Clash Royale|torre
Clash of Clans|vila
Pokémon GO|caminhada
The Sims|casa
Mario Kart|casco
God of War|machado
Resident Evil|vírus
The Last of Us|jornada
Crash Bandicoot|caixas
Donkey Kong|barril
Guitar Hero|botões
Just Dance|suor
Red Dead Redemption|cavalo
Assassin's Creed|capuz
Need for Speed|corrida
Stardew Valley|plantação
Fall Guys|tombo
Brawl Stars|arena
Flappy Bird|canos
Jogo da cobrinha|crescer
Campo minado|cuidado` },

{ id: 'herois', nome: 'Heróis e vilões', icone: 'zap', palavras: `
Homem-Aranha|teia
Batman|noite
Superman|capa
Mulher-Maravilha|laço
Homem de Ferro|armadura
Capitão América|escudo
Thor|trovão
Hulk|raiva
Viúva Negra|espiã
Pantera Negra|reino
Doutor Estranho|magia
Homem-Formiga|tamanho
Flash|pressa
Aquaman|mar
Lanterna Verde|anel
Wolverine|garras
Deadpool|piada
Groot|madeira
Rocket|guaxinim
Feiticeira Escarlate|vermelho
Gavião Arqueiro|mira
Robin|parceiro
Mulher-Gato|chicote
Coringa|risada
Arlequina|taco
Thanos|estalo
Loki|irmão
Venom|língua
Duende Verde|voo
Doutor Octopus|braços
Magneto|metal
Lex Luthor|careca
Pinguim|guarda-chuva
Charada|pergunta
Darth Vader|respiração
Voldemort|nome
Malévola|chifres
Cruella|casaco
Professor Xavier|mente
Tempestade|clima
Quarteto Fantástico|família
Chapolin Colorado|antenas` },

{ id: 'desenhos', nome: 'Desenhos e animações', icone: 'tv', palavras: `
Bob Esponja|mar
Mickey Mouse|orelhas
Turma da Mônica|bairro
Cebolinha|planos
Cascão|água
Magali|fome
Tom e Jerry|perseguição
Scooby-Doo|mistério
Os Simpsons|amarelo
Pica-Pau|risada
Pernalonga|cenoura
Frajola|frustração
Popeye|força
Os Flintstones|pedra
Os Jetsons|futuro
Shrek|pântano
Frozen|gelo
O Rei Leão|savana
Toy Story|brinquedos
Procurando Nemo|oceano
Moana|ilha
Divertida Mente|sentimentos
Carros|corrida
Monstros S.A.|porta
Up: Altas Aventuras|balões
Os Incríveis|família
Ratatouille|cozinha
Madagascar|fuga
A Era do Gelo|frio
Kung Fu Panda|macarrão
Meu Malvado Favorito|amarelo
Peppa Pig|lama
Galinha Pintadinha|azul
Patrulha Canina|resgate
Ben 10|relógio
As Meninas Superpoderosas|trio
Phineas e Ferb|verão
Os Padrinhos Mágicos|desejo
Pinóquio|mentira
Cinderela|meia-noite
Branca de Neve|maçã
Aladdin|lâmpada` },

{ id: 'internet', nome: 'Internet e memes', icone: 'smartphone', palavras: `
Selfie|braço
Grupo da família|bom dia
Figurinha de WhatsApp|resposta
Áudio de dez minutos|paciência
TikTok|dancinha
Stories|24 horas
Live|ao vivo
Influenciador|parceria
Hater|comentário
Cancelamento|polêmica
Spoiler|raiva
Fake news|corrente
Textão|opinião
Emoji|carinha
Hashtag|símbolo
Wi-Fi|senha
Bateria fraca|desespero
Print|prova
Bloquear alguém|fim
Visualizou e não respondeu|ansiedade
Pix|rápido
Inteligência artificial|robô
Podcast|conversa
Unboxing|caixa
Dublagem|boca
Trend|cópia
Meme|risada
Gif|repetição
QR Code|quadrado
Carregador|fio
Senha esquecida|e-mail
Golpe do Pix|cuidado
Gemidão do Zap|susto
Nazaré confusa|contas
Bolo de limão da vizinha|receita
Stalkear|escondido
Shippar|casal
Chamada de vídeo|câmera
Filtro|rosto
Fone de ouvido|nó
Modo avião|sossego
Compra por impulso|arrependimento` },

{ id: 'profissoes', nome: 'Profissões', icone: 'briefcase', palavras: `
Médico|plantão
Professor|quadro
Bombeiro|sirene
Policial|farda
Advogado|terno
Dentista|cadeira
Enfermeiro|cuidado
Cozinheiro|avental
Padeiro|madrugada
Motorista de aplicativo|avaliação
Motoboy|pressa
Caminhoneiro|estrada
Piloto|altura
Comissário de bordo|corredor
Astronauta|distância
Pedreiro|massa
Eletricista|choque
Encanador|vazamento
Mecânico|graxa
Cabeleireiro|conversa
Manicure|cores
Jornalista|pergunta
Fotógrafo|luz
Ator|papel
Cantor|garganta
Palhaço|nariz
Mágico|cartola
Juiz|martelo
Detetive|pista
Veterinário|bicho
Agricultor|sol
Pescador|paciência
Salva-vidas|apito
Garçom|bandeja
Vendedor|comissão
Programador|café
Arquiteto|maquete
Carteiro|cachorro
Gari|varrer
Porteiro|entrada
Costureira|linha
Árbitro|apito` },

{ id: 'comidas', nome: 'Comidas e bebidas', icone: 'utensils', palavras: `
Pizza|fatia
Hambúrguer|camadas
Feijoada|sábado
Churrasco|brasa
Coxinha|gota
Pastel|feira
Pão de queijo|mineiro
Brigadeiro|festa
Açaí|roxo
Tapioca|branca
Acarajé|dendê
Moqueca|panela
Lasanha|domingo
Macarrão instantâneo|três minutos
Sushi|cru
Cachorro-quente|molho
Batata frita|crocante
Pipoca|estouro
Sorvete|derrete
Pudim|furinhos
Paçoca|esfarela
Pamonha|palha
Cuscuz|vapor
Farofa|seca
Arroz com feijão|dia a dia
Ovo frito|gema
Panetone|dezembro
Bolo de cenoura|cobertura
Torta de limão|azedo
Queijo|rato
Banana|casca
Melancia|semente
Abacaxi|coroa
Manga|fiapo
Morango|vermelho
Coco|duro
Café|manhã
Chimarrão|quente
Caldo de cana|doce
Suco de laranja|vitamina
Leite condensado|lata
Pimenta|ardor` },

{ id: 'animais', nome: 'Animais', icone: 'paw-print', palavras: `
Cachorro|lealdade
Gato|independente
Leão|rei
Elefante|memória
Girafa|altura
Macaco|galho
Zebra|listras
Tubarão|dentes
Golfinho|inteligente
Baleia|gigante
Polvo|braços
Pinguim|frio
Urso|sono
Lobo|matilha
Raposa|esperta
Coelho|salto
Tartaruga|casa
Jacaré|boca
Cobra|rasteja
Capivara|calma
Onça-pintada|manchas
Tamanduá|língua
Preguiça|devagar
Tatu|bola
Arara|cores
Papagaio|repetição
Tucano|bico
Coruja|noite
Águia|visão
Galinha|ovo
Pato|lagoa
Cavalo|corrida
Vaca|pasto
Porco|lama
Ovelha|lã
Camelo|sede
Canguru|bolsa
Morcego|ponta-cabeça
Borboleta|transformação
Abelha|doce
Formiga|trabalho
Barata|pânico` },

{ id: 'objetos', nome: 'Coisas do dia a dia', icone: 'armchair', palavras: `
Guarda-chuva|esquecido
Chave|bolso
Espelho|imagem
Escova de dentes|manhã
Travesseiro|cabeça
Cobertor|inverno
Controle remoto|sumiço
Geladeira|frio
Fogão|chama
Micro-ondas|apito
Liquidificador|barulho
Ventilador|giro
Ar-condicionado|briga
Chuveiro|cantar
Sabonete|escorrega
Toalha|úmida
Papel higiênico|rolo
Vassoura|canto
Balde|alça
Óculos|rosto
Relógio|atraso
Carteira|documentos
Mochila|costas
Caneta|empréstimo
Tesoura|corte
Fita adesiva|ponta
Martelo|dedo
Lanterna|escuro
Vela|apagar
Isqueiro|faísca
Escada|degrau
Sofá|cochilo
Rede|balanço
Cadeira de praia|dobrar
Garrafa térmica|temperatura
Panela de pressão|chiado
Abridor de latas|dificuldade
Pregador de roupa|varal
Ferro de passar|vapor
Cabide|armário
Tapete|entrada
Despertador|soneca` },
].map(t => ({ ...t, palavras: t.palavras.trim().split('\n').map(l => { const [p, d] = l.split('|'); return { p, d } }) }));
