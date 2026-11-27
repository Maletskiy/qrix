import type { LandingBundle, LandingPage } from "../types";

const chrome = {
  htmlLang: "fr",
  langName: "Français",
  tagline: "Pas de carré. Juste un code.",
  openApp: "Ouvrir le générateur",
  demoTitle: "Ce que contient ce code",
  faqTitle: "L'essentiel en bref",
  guidesTitle: "Autres guides",
  hubTitle: "Guides QR et codes-barres",
  hubLede: "Des guides concrets : Wi-Fi invité, logo dans le code, statique ou dynamique, types de codes-barres et marquage des produits.",
  groupQr: "QR",
  groupBarcode: "Code-barres",
  filterAll: "Tous",
  footerNote: "Les codes sont générés entièrement dans le navigateur : adresses, mots de passe et montants ne sont jamais envoyés.",
  breadcrumbHome: "Générateur de QR codes",
  langSwitchLabel: "Langue de la page",
  footerAuthor: "Qrix — générateur de QR codes",
};

const pages: LandingPage[] = [
  {
    slug: "qr-code-wifi",
    title: "QR code Wi-Fi : vos invités se connectent seuls",
    description:
      "Comment créer un QR code Wi-Fi pour que vos invités se connectent sans mot de passe sur un papier. Format WIFI:, échappement des caractères et réseau masqué.",
    h1: "QR code Wi-Fi : vos invités se connectent sans mot de passe sur un papier",
    lede: "On pointe l'appareil photo du téléphone, et le système propose de se connecter au réseau. Plus besoin de dicter le mot de passe ni de l'épeler lettre par lettre.",
    demo: {
      value: "WIFI:T:WPA;S:Coffee Lab;P:espresso2026;;",
      label: "Type de chiffrement, nom du réseau et mot de passe : tout est dans le code",
    },
    sections: [
      {
        heading: "Comment ça fonctionne",
        paragraphs: [
          "Le QR contient une chaîne au format WIFI: qui réunit quatre champs : le type de chiffrement (T), le nom du réseau (S), le mot de passe (P) et l'indicateur de réseau masqué (H). Le téléphone la découpe et préremplit la fenêtre de connexion du système. Aucune application et aucune connexion internet ne sont nécessaires : l'information est déjà dans l'image.",
          "Le code fonctionne donc indéfiniment : il ne renvoie vers aucun site, ne dépend d'aucun hébergement et continuera de s'ouvrir même après un changement de fournisseur d'accès. Seul l'état physique peut l'abîmer : soleil, eau ou impression trop petite.",
        ],
      },
      {
        heading: "Les caractères qui cassent le code",
        paragraphs: [
          "Dans le format WIFI:, les séparateurs sont le point-virgule, les deux-points, la virgule, l'antislash et le guillemet double. Si le mot de passe en contient un, il faut l'échapper avec un antislash, sinon le téléphone coupe le mot de passe au séparateur et la connexion échoue.",
          "Qrix applique l'échappement normalisé automatiquement : un mot de passe du type `coffee;2026` ne se retrouve pas scindé en deux. Même chose pour les accents dans le nom du réseau : ils sont encodés en UTF-8 et lus correctement par les téléphones.",
        ],
      },
      {
        heading: "Où l'afficher",
        paragraphs: [
          "Sur le comptoir de l'accueil, sur une table de café, dans une salle de réunion, sur le Wi-Fi invité d'un appartement, dans l'espace d'attente d'un salon. Le plus pratique est de le placer près d'une prise ou bien en vue à l'entrée, là où le visiteur a déjà son téléphone en main.",
          "Pour l'imprimé, prenez le SVG : il ne perd pas en netteté à l'agrandissement et s'imprime à n'importe quelle taille. Pour un écran ou une messagerie, un PNG suffit. Le côté minimal du code tourne autour de 2 centimètres en impression, sinon l'appareil photo ne distingue plus les modules.",
        ],
      },
      {
        heading: "À garder en tête",
        paragraphs: [
          "Le QR code ne chiffre pas le mot de passe : quiconque le voit obtient l'accès au réseau. N'affichez donc pas celui du réseau principal : créez plutôt un SSID invité distinct, que vous pouvez changer en une manipulation sans reconfigurer les appareils de travail.",
          "Et ne donnez pas au réseau invité l'accès aux ressources locales : imprimantes, NAS, caméras. Le QR répond au besoin de se connecter vite, pas à celui de se connecter de façon sûre.",
        ],
      },
    ],
    faq: [
      {
        q: "Faut-il internet pour se connecter avec ce code ?",
        a: "Non. Les informations du réseau sont dans le code lui-même, le téléphone n'a rien à télécharger. Internet arrive une fois la connexion établie.",
      },
      {
        q: "Que faire s'il faut changer le mot de passe ?",
        a: "Un code statique doit être réimprimé. C'est justement pourquoi on crée un réseau invité à part : changer son mot de passe coûte moins cher que refaire les affiches de tout l'établissement.",
      },
      {
        q: "Pourquoi l'appareil photo voit le code mais ne propose pas de se connecter ?",
        a: "Le plus souvent, le type de chiffrement manque ou il est erroné. Autre possibilité : le code est trop petit ou abîmé, le téléphone lit l'adresse mais ne décode pas la chaîne WIFI:. Vérifiez le code avec un scanner avant l'impression.",
      },
      {
        q: "Peut-on faire un seul code pour plusieurs réseaux ?",
        a: "Non, un code correspond à un réseau. Pour deux réseaux, il faut deux codes ou une page d'instructions avec un lien.",
      },
    ],
    cta: "Créer un code Wi-Fi",
    ctaHref: "/?type=wifi",
  },
  {
    slug: "qr-code-avec-logo",
    title: "QR code avec logo : la marque dans le code",
    description:
      "Comment créer un QR code avec logo sans le rendre illisible : découpe des modules au lieu d'une image posée dessus, correction d'erreur et rendu vectoriel SVG.",
    h1: "QR code avec logo : la marque dans le code, pas par-dessus",
    lede: "Le logo n'est pas collé au-dessus : les modules qu'il occupe sont découpés, une marge nette reste autour, et le code se lit toujours au scanner.",
    demo: {
      value: "https://qr-ix.com/",
      label: "Lien vers le générateur : le logo est découpé dans les modules, pas superposé",
    },
    sections: [
      {
        heading: "Pourquoi on ne pose pas simplement une image",
        paragraphs: [
          "Un QR code est une grille de modules, où chaque carré porte des bits de données et des informations de service. Si une image recouvre une partie des modules, les données sont perdues. La correction d'erreur compense en partie ces pertes : au niveau H, le code tolère jusqu'à 30 % de surface perdue, mais on franchit vite la limite à l'aveugle, surtout sur les liens courts où il y a moins de modules.",
          "« Poser le logo au centre dans un logiciel » relève donc du hasard. Tantôt ça se lit, tantôt non, et on le découvre en général après l'impression du tirage.",
        ],
      },
      {
        heading: "Comment Qrix procède",
        paragraphs: [
          "Les modules sous le logo ne sont pas recouverts : ils sont retirés du code, et le motif autour est recalculé avec une marge nette. Si vous changez la taille, l'espacement ou l'arrondi, la zone découpée est recalculée en même temps.",
          "Si le logo devient trop grand pour le niveau de correction choisi, l'interface prévient avant l'export, et non après. Ce n'est pas une garantie valable pour tous les scanners du monde, mais cela supprime la façon la plus courante de ruiner un code.",
        ],
      },
      {
        heading: "Taille et correction d'erreur",
        paragraphs: [
          "Gardez le logo dans un ordre de grandeur d'un quart de la surface du code et réglez la correction sur H. Mieux vaut un logo contrasté et sans petits détails : sur un écran réduit ou un scanner bon marché, les traits fins se mélangent.",
          "Testez impérativement le code final sur deux ou trois téléphones et en faible luminosité. Un code élégant qui ne se lit pas dans la rue n'est qu'une image.",
        ],
      },
      {
        heading: "Le logo reste vectoriel",
        paragraphs: [
          "Un logo SVG est intégré au fichier sous forme de tracés réels, et non d'une image matricielle placée en dessous. Dans Figma et Illustrator, ce code s'ouvre comme un vecteur : on peut l'agrandir jusqu'au format d'une enseigne sans perte de qualité.",
          "Le logo vient de votre fichier et il est traité dans le navigateur : il n'est pas envoyé à un serveur. C'est utile si le logo contient une marque non publiée ou des droits appartenant à un tiers.",
        ],
      },
    ],
    faq: [
      {
        q: "Quelle taille le logo peut-il atteindre ?",
        a: "En pratique, environ un quart de la surface du code avec la correction H. Au-delà, le risque augmente qu'un scanner bon marché ne suive pas, surtout si le lien est court.",
      },
      {
        q: "Faut-il vraiment la correction H ?",
        a: "Pour un code avec logo, oui, c'est le minimum raisonnable. H restaure jusqu'à 30 % de surface abîmée, Q jusqu'à 25 %.",
      },
      {
        q: "Peut-on charger son propre logo ?",
        a: "Oui, en PNG ou en SVG jusqu'à 1 Mo. Le fichier est traité localement dans le navigateur et n'est envoyé nulle part.",
      },
      {
        q: "Que faire si le code avec logo ne se lit pas ?",
        a: "Réduisez le logo, augmentez la marge autour du code et passez la correction en H. Si cela ne suffit pas, retirez la forme décorative des modules : elle aussi consomme de la surface.",
      },
    ],
    cta: "Ajouter un logo au code",
    ctaHref: "/",
  },
  {
    slug: "qr-code-bitcoin",
    title: "QR code Bitcoin : adresse, montant et libellé",
    description:
      "QR code Bitcoin au standard BIP-21 : adresse, montant, libellé et message. Comment le portefeuille préremplit le montant et pourquoi la précision compte.",
    h1: "QR code Bitcoin : adresse, montant et libellé au format BIP-21",
    lede: "Le portefeuille remplit l'adresse et le montant tout seul : le payeur ne recopie pas l'adresse à la main et ne se trompe pas du nombre de zéros.",
    demo: {
      value: "bitcoin:bc1qar0srrr7xfkvy5l643lydnw9re59gtzzwf5mdq?amount=0.015&label=Coffee%20Lab",
      label: "Adresse, montant de 0.015 BTC et libellé du destinataire, au standard BIP-21",
    },
    sections: [
      {
        heading: "Ce que contient le code",
        paragraphs: [
          "Une demande de paiement en bitcoin est décrite par le standard BIP-21 : le schéma bitcoin:, l'adresse, puis, après le point d'interrogation, des paramètres. amount fixe le montant, label le nom du destinataire, message un texte libre que le payeur verra.",
          "Le montant s'exprime en BTC sous forme décimale, et non en satoshi. C'est une source fréquente de confusion : un code assemblé « à vue » injecte un montant cent millions de fois trop grand ou trop petit.",
        ],
      },
      {
        heading: "La précision du montant",
        paragraphs: [
          "0.015 BTC n'est pas représentable exactement en virgule flottante binaire, un calcul naïf donne donc 0.01499999. Qrix convertit le montant via BigInt, et ce qui entre dans le code est exactement ce que vous avez saisi.",
          "Pour les cryptomonnaies, ce n'est pas du pédantisme : un écart d'un satoshi signifie que le portefeuille affichera un montant différent de celui convenu, et que le paiement devra être rapproché à la main.",
        ],
      },
      {
        heading: "Des réseaux, des schémas",
        paragraphs: [
          "Bitcoin, Litecoin et Dogecoin utilisent BIP-21. Ethereum passe par ERC-681, où le montant se compte en wei. Solana utilise Solana Pay, TON dispose de son propre schéma en nanoton. Un « adresse et montant » universel n'existe pas : c'est pourquoi les codes issus de services qui appliquent un seul gabarit à tout ne remplissent souvent pas le montant.",
          "Qrix construit le schéma réseau par réseau et contrôle le format de l'adresse : base58, bech32, hex. Pour les jetons comme USDT, seule l'adresse entre dans le code : c'est le portefeuille qui détermine le réseau et le contrat.",
        ],
      },
      {
        heading: "Ce que le QR ne règle pas",
        paragraphs: [
          "Le code contient une adresse et un montant, rien de plus. Les clés privées n'y figurent pas, et aucune signature ne peut être falsifiée via un QR. Il ne protège pas non plus d'une substitution d'adresse : quelqu'un qui accède à votre mise en page peut remplacer le code entier.",
          "On vérifie donc toujours à l'œil les premiers et derniers caractères de l'adresse, et pour les grosses sommes on contrôle l'adresse dans le portefeuille lui-même. Le QR supprime les fautes de frappe, il ne remplace pas l'attention.",
        ],
      },
    ],
    faq: [
      {
        q: "Peut-on faire un code sans montant ?",
        a: "Oui. Le portefeuille ne préremplit alors que l'adresse et le payeur saisit le montant lui-même, ce qui convient aux dons et aux pourboires.",
      },
      {
        q: "Pourquoi le portefeuille ouvre l'adresse sans remplir le montant ?",
        a: "Le schéma ne correspond probablement pas au réseau : par exemple BIP-21 pour un réseau qui ne le prend pas en charge, ou un montant en satoshi au lieu de BTC.",
      },
      {
        q: "Est-il sûr de publier un tel code ?",
        a: "Oui. Le code ne contient qu'une adresse publique et un montant. Les clés privées, la phrase seed et les mots de passe n'y entrent jamais.",
      },
      {
        q: "Lightning est-il pris en charge ?",
        a: "Non. Les paiements Lightning utilisent un format distinct, BOLT11 : c'est un autre schéma, et un code bitcoin classique ne le remplace pas.",
      },
    ],
    cta: "Créer un code Bitcoin",
    ctaHref: "/?type=crypto&coin=btc",
  },
  {
    slug: "qr-code-svg",
    title: "QR code en SVG : un seul vecteur pour l'impression",
    description:
      "Pourquoi l'imprimé demande du SVG et non du PNG : un seul tracé vectoriel au lieu de cent calques, de vrais trous dans les repères et un libellé en courbes.",
    h1: "QR code en SVG : un seul vecteur pour l'impression et les maquettes",
    lede: "Tout le code tient dans un seul tracé vectoriel. Dans Figma et Illustrator, c'est un objet unique qui s'agrandit au format d'une enseigne sans perte de qualité.",
    demo: {
      value: "https://example.com/poster",
      label: "Lien pour une maquette imprimée : le code reste vectoriel à toute taille",
    },
    sections: [
      {
        heading: "Pourquoi pas du PNG",
        paragraphs: [
          "Le PNG est une image matricielle : une grille de pixels de taille fixe. À l'écran, il passe bien, mais dès qu'on l'agrandit dans une maquette ou à l'impression, les bords des modules bavent et les petits éléments se mélangent. Le scanner a besoin de limites nettes, pas de lissage.",
          "Pour une carte de visite ou un flyer, un PNG de 1000 pixels suffit souvent. Pour une bâche, une enseigne ou un emballage, il faut du vectoriel : sinon l'imprimeur refuse simplement le fichier, ou imprime une bouillie.",
        ],
      },
      {
        heading: "Un seul tracé au lieu de cent calques",
        paragraphs: [
          "À l'export Qrix, les modules, les contours des motifs de repérage et leur noyau central sont réunis dans un unique élément path avec la règle de remplissage nonzero. Les contours intérieurs des repères tournent dans le sens antihoraire et produisent de vrais trous, et non des pastilles blanches.",
          "La différence en pratique : dans Illustrator et Figma, le fichier s'ouvre comme un objet unique. On peut le colorer, le mettre à l'échelle et le poser sur une maquette sans démonter cent carrés séparés.",
        ],
      },
      {
        heading: "Contraintes d'impression",
        paragraphs: [
          "Laissez une zone de silence autour du code : au minimum quatre modules, et davantage si possible. N'imprimez pas sur du brillant, du film métallisé ou un fond sombre : les reflets et le faible contraste tuent la lecture plus vite qu'une erreur dans les données.",
          "La taille minimale sur papier tourne autour de 2 centimètres de côté, davantage pour les liens longs. Vérifiez la maquette sur une imprimante réelle et scannez à la distance depuis laquelle les gens scanneront.",
        ],
      },
      {
        heading: "Le libellé reste vectoriel lui aussi",
        paragraphs: [
          "Si vous activez le libellé sous le code, le texte est converti en courbes de sa propre police. Dans la maquette, il ne sera pas remplacé par une police système et ne se décalera pas à l'ouverture sur une autre machine, ce qui arrive justement souvent aux calques de texte dans les fichiers qu'on reçoit.",
          "Le libellé se place en dehors de la zone de silence du symbole : il n'affecte donc pas la lecture, conformément au standard.",
        ],
      },
    ],
    faq: [
      {
        q: "Quelle résolution pour le PNG, alors ?",
        a: "Pour l'impression, prenez au moins 1000 pixels de côté et vérifiez la taille physique : 300 dpi pour 5 centimètres, c'est environ 590 pixels.",
      },
      {
        q: "Peut-on obtenir du CMYK ?",
        a: "Le SVG stocke la couleur en RGB. Pour l'imprimeur, convertissez dans la maquette ou à l'export PDF : mieux vaut le faire une seule fois et contrôler sur une épreuve.",
      },
      {
        q: "Faut-il un fond perdu ?",
        a: "Si le code est proche du bord, oui, ajoutez un fond perdu dans la maquette. Mais gardez le code lui-même à distance de la ligne de coupe, pour qu'il ne soit pas rogné.",
      },
      {
        q: "Le SVG convient-il à la broderie ou à la gravure ?",
        a: "Pour la gravure, en général oui, si les contours sont nets. Pour la broderie, une préparation spécifique est nécessaire : les modules fins se perdent dans les points, il vaut mieux agrandir le code et simplifier la forme.",
      },
    ],
    cta: "Télécharger le code en SVG",
    ctaHref: "/",
  },
  {
    slug: "istoriya-qr-kodov",
    title: "Histoire du QR code : du stock de pièces au menu du café",
    description:
      "Comment Denso Wave a inventé le QR code en 1994 : pourquoi les usines automobiles en avaient besoin, ce que le jeu de go y fait et pourquoi le standard s'est imposé.",
    h1: "Histoire du QR code : du stock de pièces au menu du café",
    lede: "Le QR code n'a pas été inventé pour la publicité. Il est né dans une usine pour scanner plus vite les pièces sur une chaîne — et trente ans plus tard, il a atterri sur les tables de café.",
    demo: {
      value: "Quick Response - Denso Wave, 1994",
      label: "La toute première ligne qu'on aurait pu mettre dans un code",
    },
    sections: [
      {
        heading: "Le problème d'origine",
        paragraphs: [
          "Au début des années quatre-vingt-dix, chez Denso, fabricant de composants automobiles, les pièces portaient de simples codes-barres linéaires. Un code contenait peu : une référence, parfois un lot. Les opérateurs scannaient plusieurs étiquettes à la suite, et sur une chaîne chaque seconde perdue se multiplie par des milliers d'opérations par jour.",
          "Il fallait un code plus riche et plus rapide à lire, sous n'importe quel angle : l'opérateur passe le lecteur sur la pièce au lieu de viser une bande droite. Un code-barres linéaire ne sait pas faire cela — il n'encode les données que sur sa largeur, sur une seule ligne.",
        ],
      },
      {
        heading: "Du plateau de go à une grille de modules",
        paragraphs: [
          "L'équipe était dirigée par Masahiro Hara. Selon son récit, l'idée vient du plateau de go : la position des pierres sur une grille peut se coder aussi densément que des cases noires et blanches. C'est ainsi qu'une matrice bidimensionnelle de modules a remplacé une rangée de barres.",
          "Pour que le code se lise dans n'importe quelle position, trois carrés de repérage ont été placés dans les angles — les trois carrés que la caméra utilise pour trouver le code et comprendre son orientation. Le lecteur s'appuie sur eux : le code peut être posé de travers, à l'envers ou légèrement incliné, il suffit que les trois repères soient visibles.",
          "Le nom Quick Response — « réponse rapide » — traduisait l'exigence principale : la reconnaissance devait être nettement plus rapide que celle d'un code-barres. Le premier prototype fonctionnel date de 1994.",
        ],
      },
      {
        heading: "Un standard que personne n'a verrouillé",
        paragraphs: [
          "En 1999, le code entre dans la norme japonaise JIS X 0510, en 2000 dans l'ISO/IEC 18004. La spécification fixe les versions de 21×21 à 177×177 modules, quatre niveaux de correction d'erreur et les règles d'encodage du texte, des chiffres et des octets.",
          "La correction d'erreur explique en partie son succès. La redondance est prévue d'avance : au niveau H, jusqu'à 30 % de la surface peuvent être perdus et le message reste lisible. C'est pourquoi un logo au centre, une étiquette usée ou un reflet ne tuent généralement pas le code.",
          "Denso Wave détenait un brevet, mais n'a jamais réclamé de redevances et a publié la spécification. Cette ouverture a fait du QR un standard commun : n'importe qui pouvait fabriquer lecteurs et générateurs sans autorisation.",
        ],
      },
      {
        heading: "Comment le code a quitté l'usine",
        paragraphs: [
          "Le QR s'est d'abord imposé au Japon : cartes de visite, billets, emballages, et des téléphones capables de le lire plus tôt qu'ailleurs. Ailleurs, il est longtemps resté exotique — il fallait un lecteur, puis une application dédiée.",
          "Le tournant est venu quand les caméras des smartphones ont su le lire seules : en 2017, le scanner est apparu directement dans l'appareil photo d'iOS 11, et Android a proposé la même chose via les services Google. Puis la pandémie de 2020 a banalisé le QR : menus, contrôles d'accès, paiements, cartes d'embarquement.",
          "Le code lui-même n'a presque pas changé — c'est ce qui l'entoure qui a changé. Des codes dynamiques dont le lien se modifie après impression sont apparus, avec des statistiques de scans. La matrice reste la même grille, inventée pour un entrepôt.",
        ],
      },
    ],
    faq: [
      {
        q: "Qui a inventé le QR code et quand ?",
        a: "L'équipe de Denso Wave dirigée par Masahiro Hara, en 1994. La demande était industrielle : lire plus vite et plus sûrement les données des pièces en usine.",
      },
      {
        q: "Pourquoi l'appelle-t-on Quick Response ?",
        a: "Littéralement « réponse rapide » : le code devait remplacer le code-barres, plus lent à lire et de moindre capacité.",
      },
      {
        q: "Le QR code est-il un standard ouvert ?",
        a: "Oui. La spécification est publiée et fixée dans l'ISO/IEC 18004, et Denso Wave ne perçoit pas de redevances.",
      },
      {
        q: "Est-il vrai qu'un code partiellement masqué reste lisible ?",
        a: "Oui, grâce à la correction d'erreur. Au niveau H, jusqu'à 30 % de la surface peuvent manquer et le code se lit encore — d'où les logos au centre.",
      },
    ],
    cta: "Créer son QR code",
    ctaHref: "/",
  },
  {
    slug: "staticheskie-i-dinamicheskie-qr",
    title: "QR statique ou dynamique : différences et choix",
    description:
      "Ce qui distingue un QR statique d'un QR dynamique : ce qu'il contient, la possibilité de changer le lien après impression, l'origine des statistiques et le prix de la souplesse.",
    h1: "QR statique ou dynamique : différences et choix",
    lede: "L'un contient les données elles-mêmes, l'autre une adresse courte. Tout en découle : peut-on changer le contenu après impression, faut-il un serveur et que se passe-t-il si le service ferme.",
    demo: {
      value: "https://qr-ix.com/d/example",
      label: "Une adresse courte : derrière elle, un lien modifiable",
    },
    sections: [
      {
        heading: "Ce que contient le code",
        paragraphs: [
          "Un code statique porte les données : adresse d'un site, texte, chaîne Wi-Fi, numéro de téléphone. Le téléphone lit la matrice et obtient la valeur immédiatement, sans intermédiaire. On peut l'imprimer sur un carton, l'insérer dans un PDF et l'oublier : il fonctionne tant que l'image reste lisible.",
          "Un code dynamique porte une adresse courte du type qr-ix.com/d/abc123. Le téléphone ouvre cette adresse, le serveur regarde ce qui est enregistré dans le code et envoie la personne plus loin, vers le nouveau lien. La matrice ne change pas ; la réponse du serveur, si.",
          "D'où la conséquence principale : un code statique ne se reprogramme pas. Si le lien devient obsolète, il faut réimprimer. Un code dynamique se modifie autant de fois que nécessaire, tant que l'enregistrement sur le serveur existe.",
        ],
      },
      {
        heading: "Ce qui est possible et ce qui ne l'est pas",
        paragraphs: [
          "Un code dynamique apporte deux choses qu'un statique n'a pas : la modification du contenu après impression et les statistiques de scans. On voit combien de fois le code a été scanné, quels jours, depuis quels pays et sur quels appareils. Cela permet aussi de comparer deux emplacements ou deux tirages sans retoucher la maquette.",
          "Mais la souplesse ne concerne que le lien. Si le code doit contenir des données et non une adresse — Wi-Fi, chaîne de paiement Bitcoin, vCard —, le dynamique n'a pas de sens : le téléphone attend ces données dans le code, pas une page qui les affiche. Un tel code reste statique quel que soit le service.",
          "La règle honnête est donc simple : on rend dynamique ce qu'une personne ouvre comme un lien. Le reste est statique, ce n'est pas une limite mais une propriété du format.",
        ],
      },
      {
        heading: "Ce que coûte la souplesse",
        paragraphs: [
          "Un code dynamique dépend d'un serveur. Tant que le service vit, le lien change et les statistiques s'accumulent. Si le service ferme, tous les codes imprimés du tirage cessent de mener quelque part : la matrice reste sur le carton, mais il n'y a plus de réponse derrière. C'est le risque principal, à garder en tête pour un emballage destiné à durer des années.",
          "Il y a aussi un coût de confidentialité : un code statique ne touche jamais au réseau, un code dynamique sait qu'il a été scanné. Un bon service collecte peu — comptage par empreinte d'IP et de jour, sans adresses brutes ni cookies. Mais le fait du scan passe tout de même par un serveur.",
          "Troisième coût : le hors-ligne. Un code statique se lit dans l'avion, dans une mine ou au sous-sol : la donnée est déjà dans l'image. Un code dynamique sans réseau ouvrira la page du navigateur, mais la redirection n'aura pas lieu.",
        ],
      },
      {
        heading: "Comment choisir",
        paragraphs: [
          "Choisissez le statique si le contenu ne changera pas : adresse d'un site, Wi-Fi invité, contact sur une carte de visite, numéro sur un emballage, notice. C'est moins cher, plus fiable et indépendant du serveur d'autrui.",
          "Choisissez le dynamique si le contenu peut changer, s'il faut des statistiques ou si plusieurs codes partagent une même destination : menu de café, campagne sur un flyer, promo sur un emballage, lien dans une publication à rediriger plus tard.",
          "Il existe aussi un compromis : imprimer un code statique qui pointe vers votre propre page de redirection. Vous gardez alors la main sur la durée de vie du lien — aussi longtemps que votre domaine existe.",
        ],
      },
    ],
    faq: [
      {
        q: "Peut-on transformer un code statique en code dynamique ?",
        a: "Non. Les données sont déjà fixées dans la matrice, l'ancien code continuera de mener au même endroit. Seul un nouveau code imprimé peut devenir dynamique.",
      },
      {
        q: "Que devient un code dynamique si le service ferme ?",
        a: "Le code cesse de fonctionner : la matrice pointe vers le domaine du service et, sans réponse, il n'y a pas de redirection. Pour un emballage durable, choisissez un service de confiance ou gardez la redirection sur votre domaine.",
      },
      {
        q: "Les codes dynamiques comptent-ils les scans sans cookies ?",
        a: "Oui. Compter le fait de la visite suffit : jour, pays et type d'appareil. Qrix ne stocke pas d'IP brute et ne pose pas de cookies — un compteur n'en a pas besoin.",
      },
      {
        q: "Pourquoi le Wi-Fi et la crypto ne peuvent-ils pas être dynamiques ?",
        a: "Le téléphone attend les données dans le code : une chaîne WIFI: avec le mot de passe ou une URI de paiement. Un lien vers une page ne connecte pas au réseau et ne remplit pas l'adresse d'un portefeuille.",
      },
    ],
    cta: "Créer un QR code",
    ctaHref: "/",
  },
  {
    slug: "dlya-chego-eshe-nuzhny-qr-kody",
    title: "À quoi servent encore les QR codes : 20 usages",
    description:
      "Un QR code n'est pas qu'un lien vers un site. Wi-Fi invité, carte de visite, menu, inventaire, cartels de musée et une dizaine d'autres tâches où il fait gagner du temps.",
    h1: "À quoi servent encore les QR codes : 20 usages",
    lede: "Le plus souvent, un QR mène à un site. Le format sait faire plus : connecter à un réseau, enregistrer un contact, ouvrir une notice, étiqueter du matériel ou raconter un objet de musée.",
    demo: {
      value: "20 usages : menu, Wi-Fi, carte, billet, stock",
      label: "Du texte simple : un code peut aussi porter un message",
    },
    sections: [
      {
        heading: "Maison et quotidien",
        paragraphs: [
          "Le Wi-Fi invité sur le frigo est le cas le plus évident : personne n'épelle le mot de passe, l'invité vise et se connecte. À côté, une carte de visite vCard : le contact entre dans le téléphone d'un geste, sans taper de chiffres.",
          "Électroménager : un code sur la machine à laver ou la cafetière ouvre la notice ou la page des consommables. Une étagère d'outils, un carton de guirlandes, un tiroir de documents — une étiquette dit ce qu'il y a dedans sans l'ouvrir.",
          "Plantes d'intérieur : un code par pot, avec le nom, la fréquence d'arrosage et la date du rempotage. Une valise avec un code sur la poignée : si elle se perd, celui qui la trouve sait où écrire, et votre numéro n'est pas imprimé à vue.",
        ],
      },
      {
        heading: "Commerce et entreprise",
        paragraphs: [
          "Menu, paiement, avis et fidélité forment la base des cafés et des salons. Un code sur la table remplace la pile de menus plastifiés, un code en caisse ouvre la page d'avis, un code en vitrine mène à la fiche produit avec tailles et stock.",
          "Promo sur l'emballage : on photographie le code du carton et on arrive sur l'offre. C'est précisément là que la différence entre statique et dynamique compte — un code statique ne saura jamais que la campagne est terminée.",
          "Événements : badge de participant, programme du colloque, lien pour joindre l'organisateur, QR sur une diapositive au lieu d'une longue adresse que personne ne tapera.",
        ],
      },
      {
        heading: "Production et entrepôt",
        paragraphs: [
          "Inventaire : un code sur une machine, un rayon ou une caisse ouvre la fiche de l'objet — numéro de série, responsable, historique des réparations. On scanne sur le terrain, là où ouvrir un ordinateur n'a pas de sens.",
          "Check-lists et rondes : un code sur une armoire ou un point de service ouvre le formulaire d'inspection, et l'opérateur coche sur place. Plus simple qu'une feuille papier qui se perd.",
          "Logistique : lignes de bon de livraison, adresses, numéros de conteneur. Les entrepôts utilisent surtout des codes-barres et du DataMatrix, mais le QR aide quand il faut plus de données ou du texte lisible.",
        ],
      },
      {
        heading: "Ville, culture et études",
        paragraphs: [
          "Cartels de musée : un code à côté de l'objet ouvre un audioguide ou une page sur son histoire, en plusieurs langues. Panneaux de ville, arrêts, monuments — même principe.",
          "Éducation : liens vers des ressources dans un manuel ou sur une feuille, QR au tableau au lieu d'une adresse interminable, codes en bibliothèque au lieu d'un formulaire.",
          "Là où le code ne sert à rien : en marchant vite, dans le noir, sur une petite étiquette vue de loin. Si taper l'adresse est plus simple que viser avec la caméra, le code n'aide pas.",
        ],
      },
    ],
    faq: [
      {
        q: "Un seul code peut-il couvrir plusieurs tâches ?",
        a: "Un code porte une valeur. S'il y a plusieurs tâches, le code mène à une page hub avec des liens — ce qui demande un serveur et, le plus souvent, un code dynamique.",
      },
      {
        q: "Faut-il un QR dans le menu s'il y a un serveur ?",
        a: "C'est une question de confort, pas d'idéologie. Le code aide quand la salle est pleine, que le menu change souvent ou qu'on veut des photos et la composition. Si le serveur va plus vite, gardez le serveur.",
      },
      {
        q: "Un tel code fonctionne-t-il sans internet ?",
        a: "Un code statique oui : la donnée est dans l'image, le réseau n'est pas nécessaire pour le lire. Un code dynamique n'ouvrira sa page qu'avec une connexion.",
      },
      {
        q: "Peut-on stocker un montant ou un mot de passe dans le code ?",
        a: "Techniquement oui, mais cela n'a guère de sens : quiconque voit le code obtient la valeur. N'inscrivez pas de mots de passe ni de montants — le code ne chiffre pas.",
      },
    ],
    cta: "Créer son code",
    ctaHref: "/",
  },
  {
    slug: "tipy-shtrih-kodov",
    group: "barcode",
    title: "Types de codes-barres : EAN, Code 128, ITF et usages",
    description:
      "Les codes-barres linéaires à connaître : EAN-13 et UPC pour la vente, Code 128 et Code 39 pour l'entrepôt, ITF-14 pour les cartons, plus quelques formats spéciaux.",
    h1: "Types de codes-barres : EAN, Code 128, ITF et usages",
    lede: "Le code-barres n'est pas une norme mais une dizaine. Le format décide des caractères possibles, du volume de données et du fait qu'une caisse ordinaire saura le lire.",
    demo: {
      value: "460123456789",
      kind: "barcode",
      format: "EAN13",
      label: "EAN-13 : douze chiffres et la clé de contrôle calculée par l'encodeur",
    },
    sections: [
      {
        heading: "Pourquoi autant de formats",
        paragraphs: [
          "Un code linéaire stocke les données dans la largeur des barres : plus il y a de caractères, plus le code est long. Chaque format a donc son alphabet et son métier : un numéro d'article à treize chiffres n'est pas un numéro de série avec lettres et tirets.",
          "Les formats diffèrent sur trois points : le jeu de caractères (chiffres seuls ou ASCII complet), la détection d'erreur (clé de contrôle obligatoire ou non) et la densité. Plus le code est dense, plus les barres sont fines et plus l'impression doit être précise.",
        ],
      },
      {
        heading: "Codes de vente : EAN-13, EAN-8, UPC-A",
        paragraphs: [
          "EAN-13 est la norme du commerce partout sauf aux États-Unis et au Canada, où règne UPC-A. Ses treize chiffres se répartissent en préfixe de pays ou d'enregistrement, numéro de fabricant et numéro d'article ; le dernier chiffre est une clé calculée à partir des douze premiers.",
          "EAN-8 existe là où l'emballage manque de place : petites boîtes, sticks, cosmétiques. UPC-A reprend l'idée avec douze chiffres pour le marché américain ; les lecteurs modernes lisent les deux, mais une caisse américaine attend UPC.",
          "À retenir : le code-barres ne contient pas le prix. Il encode un identifiant, et la caisse cherche le prix dans sa base. On ne « change pas le prix dans le code » — et ce n'est pas nécessaire.",
        ],
      },
      {
        heading: "Entrepôt et logistique : Code 128, Code 39, ITF-14",
        paragraphs: [
          "Code 128 est le plus compact des formats courants : il encode tout l'ASCII, minuscules et caractères de contrôle compris, ce qui en fait le choix des numéros de série, adresses et références internes. Somme de contrôle obligatoire, longueur variable.",
          "Code 39 est ancien et très tolérant à la qualité d'impression : majuscules, chiffres et quelques symboles seulement, mais il se lit même sur une imprimante bon marché et se vérifie à l'œil. On le voit souvent sur les étiquettes d'inventaire.",
          "ITF-14 est le code du carton : quatorze chiffres, barres larges, conçu pour la lecture à distance et les conditions sales. Il ne sert jamais en caisse — c'est le niveau de l'emballage et de l'entrepôt.",
        ],
      },
      {
        heading: "Formats spéciaux",
        paragraphs: [
          "Codabar apparaît dans les bibliothèques, les banques du sang et les anciens systèmes : chiffres et quelques symboles, structure très simple. Code 93 est un parent plus dense du Code 39, présent dans l'industrie.",
          "MSI sert à l'inventaire dans certains secteurs, chiffres uniquement. Pharmacode est réservé à l'emballage pharmaceutique : petit code numérique lu non par les caisses mais par les lignes de production.",
          "La règle courte : un produit vendu en magasin prend EAN-13 ou UPC selon le pays. Un suivi interne prend Code 128 ou Code 39. Des cartons sur palette prennent ITF-14. Le reste existe parce qu'un système précis l'exige.",
        ],
      },
    ],
    faq: [
      {
        q: "Quelle différence entre EAN-13 et UPC-A ?",
        a: "EAN-13 compte treize chiffres et sert de norme internationale. UPC-A en compte douze pour les États-Unis et le Canada. Les lecteurs lisent les deux, mais le système de caisse peut attendre un format précis.",
      },
      {
        q: "Faut-il GS1 pour imprimer des codes-barres ?",
        a: "Vendre en magasin exige un GTIN, délivré par GS1. Pour un suivi interne, un entrepôt ou un inventaire, vous pouvez imprimer vos propres codes — ils ne seront simplement pas uniques à l'échelle mondiale.",
      },
      {
        q: "Pourquoi mon code-barres n'est-il pas lu ?",
        a: "Le plus souvent : contraste, taille et zone de silence — les marges doivent rester blanches. Les barres ne doivent pas non plus être étirées de façon irrégulière : les proportions du format comptent.",
      },
      {
        q: "Peut-on imprimer des codes-barres chez soi ?",
        a: "Oui, une imprimante laser à 300 dpi suffit pour Code 128 et Code 39. Pour EAN-13, il faut une taille plus grande et une vérification au lecteur : les codes de vente sont sensibles à la géométrie.",
      },
    ],
    cta: "Créer un code-barres",
    ctaHref: "/barcode",
  },
  {
    slug: "kak-sozdat-shtrih-kod",
    group: "barcode",
    title: "Comment créer un code-barres : pas à pas",
    description:
      "Du choix du format au test au lecteur : comment créer un code-barres, quelle taille choisir, d'où viennent les données et pourquoi un code ne se lit pas du premier coup.",
    h1: "Comment créer un code-barres : pas à pas",
    lede: "Un code-barres se fait en cinq minutes dès qu'on a tranché trois points : le format nécessaire, les données à encoder et le support d'impression.",
    demo: {
      value: "QRIX-2026-001",
      kind: "barcode",
      format: "CODE128",
      label: "Code 128 : lettres, chiffres et tirets pour les références internes",
    },
    sections: [
      {
        heading: "Étape 1. Savoir qui lit le code",
        paragraphs: [
          "C'est ce qui décide du format. Si le produit va en magasin, il faut EAN-13 ou UPC-A : une caisse le lit, et sans GTIN délivré par GS1 il sera refusé. Pour un suivi interne — stock, outillage, dossiers — Code 128 ou Code 39 suffisent.",
          "Si le code vit sur un carton logistique, regardez ITF-14. L'erreur à cette étape coûte le plus cher : des étiquettes se réimpriment, un emballage imprimé au mauvais format non.",
        ],
      },
      {
        heading: "Étape 2. Rassembler les données",
        paragraphs: [
          "Pour EAN-13, treize chiffres : préfixe, numéro de fabricant, numéro d'article et clé de contrôle. Pour un code interne, n'importe quels chiffres conviennent — mais la clé doit être calculée, sinon la caisse refusera le code.",
          "Code 128 accepte presque tout : référence, numéro de série, adresse d'emplacement. Seule limite, la longueur : plus de caractères, code plus large. Sur une petite étiquette, dix caractères se lisent mieux que trente.",
        ],
      },
      {
        heading: "Étape 3. Générer et enregistrer",
        paragraphs: [
          "Dans Qrix, choisissez le format, saisissez la valeur et vérifiez l'aperçu : les barres doivent porter les mêmes caractères, et la clé doit être ajoutée automatiquement. Enregistrez en SVG pour l'impression, en PNG pour l'écran.",
          "Le SVG est préférable pour l'imprimerie : il s'agrandit sans flou et l'atelier ne réclamera pas de vectoriel. En PNG, prenez de la marge en pixels pour que le code ne devienne pas flou dans une maquette.",
        ],
      },
      {
        heading: "Étape 4. Imprimer et tester",
        paragraphs: [
          "Imprimez sur blanc et ne déformez pas : un code-barres ne se redimensionne pas en largeur indépendamment de la hauteur, les formats n'aiment pas ça. Laissez des marges : la zone de silence doit rester blanche, sinon le lecteur ne trouve pas le début du code.",
          "Testez avec le lecteur qui servira vraiment : téléphone, douchette, caisse. Si le code ne se lit pas du premier coup, augmentez la hauteur des barres et le contraste, pas la résolution de l'imprimante.",
          "Enfin, imprimez la valeur lisible sous le code. Si le lecteur tombe en panne, le numéro se saisit à la main — ce qui sauve un inventaire.",
        ],
      },
    ],
    faq: [
      {
        q: "Quel format pour un suivi interne ?",
        a: "Code 128 s'il faut lettres et chiffres, Code 39 si la tolérance d'impression prime. Pour un entrepôt avec de longs numéros, Code 128 est plus compact et plus fiable.",
      },
      {
        q: "Faut-il enregistrer un code-barres ?",
        a: "Pour vendre en magasin, oui : le GTIN s'obtient auprès de GS1. Pour un usage interne, aucune inscription n'est nécessaire — le code doit seulement être unique dans votre système.",
      },
      {
        q: "Pourquoi mon téléphone ne lit-il pas le code ?",
        a: "Souvent des reflets, une taille trop petite et l'absence de marges. Augmentez la hauteur des barres, supprimez le brillant et laissez une marge blanche d'au moins dix fois la largeur de la barre la plus fine.",
      },
      {
        q: "Peut-on imprimer sur une imprimante ordinaire ?",
        a: "Oui, une laser 300 dpi suffit pour Code 128 et Code 39. Le jet d'encre fonctionne aussi si le papier ne bave pas : les barres fines sont les premières perdues quand l'encre pénètre.",
      },
    ],
    cta: "Créer un code-barres",
    ctaHref: "/barcode",
  },
  {
    slug: "qr-kod-vizitka",
    title: "Carte de visite en QR : vCard sans erreurs",
    description:
      "Comment mettre une carte de visite dans un QR : quels champs garder, pourquoi le cyrillique casse, vCard 2.1 contre 3.0 et comment tester avant un tirage.",
    h1: "Carte de visite en QR : vCard sans erreurs",
    lede: "Ce code ne contient pas un lien mais la carte elle-même : nom, société, téléphone. Le téléphone la lit et propose d'enregistrer le contact, sans saisie et sans internet.",
    demo: {
      value: "BEGIN:VCARD\nVERSION:3.0\nFN:Alexey Maletskiy\nORG:Qrix\nTEL:+7 999 000-00-00\nEND:VCARD",
      label: "vCard : quelques lignes de texte que le téléphone transforme en contact",
    },
    sections: [
      {
        heading: "Ce qu'est vCard et pourquoi elle est dans le code",
        paragraphs: [
          "vCard est un format de carte de visite en texte, vieux de plus de vingt ans. Il prévoit des champs pour le nom, la société, la fonction, les téléphones, l'e-mail, l'adresse et une note. Téléphones et messageries le comprennent sans application.",
          "Le code stocke ces lignes entièrement : la carte fonctionne hors ligne et ne dépend d'aucun site. On vise avec la caméra, la fiche de contact apparaît, on l'enregistre d'un geste.",
          "Contrepartie : il y a plus de données que dans un lien, donc le code est plus dense. Sur une petite étiquette il peut ne pas se lire — une vCard s'imprime plus grand qu'un code ordinaire.",
        ],
      },
      {
        heading: "Le jeu minimal de champs",
        paragraphs: [
          "Minimum utile : nom (FN), société (ORG) et un moyen de contact — téléphone (TEL) ou e-mail (EMAIL). Cela suffit pour que le contact s'enregistre et reste reconnaissable.",
          "Le reste est optionnel : fonction (TITLE), site (URL), adresse (ADR), note (NOTE). Plus de champs, code plus long : les dix lignes sur les réussites sont mieux à leur place sur le papier.",
          "Le format exige BEGIN:VCARD en première ligne et END:VCARD en dernière. Sans elles, le téléphone ne sait pas que c'est une carte et affiche du texte brut.",
        ],
      },
      {
        heading: "Pourquoi le cyrillique casse",
        paragraphs: [
          "vCard 2.1 ne suppose pas l'UTF-8 par défaut, et certains téléphones anciens lisent les lettres russes comme des déchets. vCard 3.0 attend l'UTF-8, les appareils modernes la lisent correctement.",
          "Les champs contiennent des caractères de service : le point-virgule sépare les parties d'un nom, la virgule les éléments d'une liste, l'antislash échappe. Sans échappement, le téléphone coupe la valeur — une société « Ivanov; associés » devient deux.",
          "Testez donc les valeurs longues sur un vrai téléphone : iPhone et Android. C'est plus rapide que de découvrir sur un tirage pourquoi le scanner affiche la moitié du nom.",
        ],
      },
      {
        heading: "Imprimer et vérifier",
        paragraphs: [
          "Taille comparable à un code avec un lien long : à partir de trois centimètres, davantage s'il y a beaucoup de champs. Une carte se lit rarement de loin : le contraste et la netteté comptent plus que la taille.",
          "Vérifiez sur deux téléphones de systèmes différents : l'un montre un aperçu du contact, l'autre peut ouvrir du texte. C'est normal, mais assurez-vous que tous les champs sont là.",
          "Et gardez du texte lisible sur le papier : nom, téléphone, e-mail. Le code accélère l'enregistrement, mais si la caméra échoue, il faut savoir qui appeler.",
        ],
      },
    ],
    faq: [
      {
        q: "Quelle différence entre vCard et lien vers un site ?",
        a: "Un lien ouvre une page et exige internet. Une vCard garde le contact dans le code et fonctionne hors ligne, au prix d'un code plus dense.",
      },
      {
        q: "Peut-on mettre une photo dans une vCard ?",
        a: "Techniquement oui, mais le code gonfle et ne se lit plus sur papier. Pour une photo, préférez un lien vers un profil ou une page de contact.",
      },
      {
        q: "Combien de champs tiennent ?",
        a: "Plus il y a de champs, plus le code est dense et doit être imprimé grand. Limite pratique : nom, société, fonction, deux téléphones, e-mail et site.",
      },
      {
        q: "Pourquoi mon téléphone ne propose pas d'enregistrer le contact ?",
        a: "La structure est probablement cassée : il manque BEGIN:VCARD ou END:VCARD, points-virgules non échappés, ou ancien format avec un encodage incompris.",
      },
    ],
    cta: "Créer une vCard QR",
    ctaHref: "/?type=contact",
  },
  {
    slug: "razmer-i-pechat-qr",
    title: "Taille d'un QR à imprimer : combien de centimètres",
    description:
      "Comment choisir la taille d'un QR : règle de distance, pourquoi le module compte plus que les centimètres, quelles marges prévoir et pourquoi un lien long se lit moins bien.",
    h1: "Taille d'un QR à imprimer : combien de centimètres",
    lede: "Un code échoue quand ses modules sont trop petits — et la taille en centimètres ne veut rien dire à elle seule. Ce sont la densité, la distance et les marges qui décident.",
    demo: {
      value: "https://qr-ix.com/d/print",
      label: "Un lien court : moins de modules, donc un point plus gros à taille égale",
    },
    sections: [
      {
        heading: "La règle de distance",
        paragraphs: [
          "Règle de travail : un centimètre de côté pour dix centimètres de distance. Un code de 3 cm se lit à 30 cm, un code de 10 cm à un mètre, une affiche de 30 cm à trois mètres.",
          "Pour une carte de visite ou un autocollant, la limite basse est 2 cm, le confort 3 cm. En dessous de deux centimètres un téléphone peut encore lire, mais seulement avec une bonne lumière et sans reflet — sur papier mat, c'est une loterie.",
        ],
      },
      {
        heading: "Le module compte plus que les centimètres",
        paragraphs: [
          "Un QR est fait de modules, les petits carrés. Un lien court en contient moins, un lien long davantage. Mettez une adresse longue dans les mêmes 2 cm : chaque module rétrécit et le code cesse de se lire, alors que la taille imprimée n'a pas changé.",
          "Repère pratique : le côté du module ne doit pas descendre sous 0,3–0,4 mm à l'impression. Le calcul est simple : divisez la taille du code par le nombre de modules d'un côté — 29 pour la version 3, 57 pour la version 10.",
          "Conclusion : pour un petit code, raccourcissez le lien. Une adresse courte réduit la densité et laisse de la marge à une impression imprécise.",
        ],
      },
      {
        heading: "Marges, contraste et support",
        paragraphs: [
          "Le code a besoin d'une zone claire d'au moins quatre modules : c'est ainsi que le lecteur trouve les bords. Un code collé contre un bord sombre ou coupé net se lit moins bien, même si le reste est parfait.",
          "Le contraste doit être élevé : modules sombres sur fond clair. Un code inversé — clair sur sombre — n'est pas lu par tous les lecteurs, et une pellicule brillante crée un reflet qui tue la lecture.",
          "Sur film transparent et sur métal, imprimez le code sur un fond blanc : le lecteur a besoin d'un fond, sinon il voit le contraste de l'objet derrière.",
        ],
      },
      {
        heading: "Vérifier avant le tirage",
        paragraphs: [
          "Ne testez pas à l'écran : imprimez une épreuve sur le même papier et par le même procédé. Un écran est plus lumineux et plus net que toute impression, ce qui s'y lit peut déjà échouer sur papier.",
          "Testez à la distance réelle et sur plusieurs téléphones : un lecteur s'en sort mieux, un autre moins. Si le code ne se lit pas du premier coup, augmentez la taille, pas la résolution du fichier.",
        ],
      },
    ],
    faq: [
      {
        q: "Quelle taille minimale pour un QR ?",
        a: "Environ 2 cm de côté pour un lien court lu à 20–30 cm. Pour une adresse longue, le minimum augmente : les modules ne doivent pas descendre sous 0,3 mm.",
      },
      {
        q: "Pourquoi un code avec un lien long se lit-il moins bien ?",
        a: "Un lien long demande plus de modules. À taille physique égale, chaque module rétrécit et la caméra distingue moins bien les carrés voisins.",
      },
      {
        q: "Peut-on imprimer un QR sur fond coloré ?",
        a: "Oui, si le contraste avec les modules est élevé : code sombre sur fond clair. Beaucoup de lecteurs refusent l'inversion et le faible contraste.",
      },
      {
        q: "Faut-il des marges autour du code ?",
        a: "Oui, au moins quatre modules de marge claire. Sans elles, le lecteur ne trouve pas le bord du code, surtout à côté d'un texte ou du bord de l'étiquette.",
      },
    ],
    cta: "Créer un code à la bonne taille",
    ctaHref: "/",
  },
  {
    slug: "ean-13-iznutri",
    group: "barcode",
    title: "EAN-13 de l'intérieur : les chiffres et la clé de contrôle",
    description:
      "Démonter un code-barres de vente : préfixe pays, numéro de fabricant, numéro d'article et clé de contrôle, avec un calcul détaillé.",
    h1: "EAN-13 de l'intérieur : les chiffres et la clé de contrôle",
    lede: "Les treize chiffres sous les barres ne sont pas un hasard. Ils portent le pays d'enregistrement, le fabricant, l'article et une clé qui attrape les fautes de frappe.",
    demo: {
      value: "4601234567893",
      kind: "barcode",
      format: "EAN13",
      label: "Treize chiffres : le dernier est une clé calculée sur les douze premiers",
    },
    sections: [
      {
        heading: "De quoi se compose le numéro",
        paragraphs: [
          "EAN-13 est un GTIN de treize chiffres. Les deux ou trois premiers indiquent le pays ou la région d'enregistrement, puis vient le numéro d'entreprise délivré par GS1, ensuite le numéro d'article dans l'entreprise, et le dernier chiffre est la clé de contrôle.",
          "Le préfixe ne dit pas où le produit a été fabriqué : il indique où le numéro a été enregistré. Un chocolat fabriqué dans un pays peut porter le préfixe d'un autre si la marque y a enregistré son code.",
          "Le numéro d'article est unique dans l'entreprise. Un GTIN, c'est un produit avec un poids et un emballage : si le volume ou le goût change, il faut un nouveau code.",
        ],
      },
      {
        heading: "Comment se calcule la clé",
        paragraphs: [
          "On prend les douze premiers chiffres et on les numérote de gauche à droite. Les positions impaires sont multipliées par 1, les positions paires par 3. On additionne, on écarte les dizaines et on complète le reste jusqu'à dix.",
          "Exemple : 4 6 0 1 2 3 4 5 6 7 8 9. Somme pondérée : 4 + 18 + 0 + 3 + 2 + 9 + 4 + 15 + 6 + 21 + 8 + 27 = 117. Le dernier chiffre est 7, donc la clé est 3 — soit 4601234567893.",
          "La clé attrape justement les fautes de frappe : une seule erreur change la somme et le code ne tombe plus juste. La caisse ou le lecteur refusera ce code-barres.",
        ],
      },
      {
        heading: "Pourquoi la caisse râle",
        paragraphs: [
          "Trois causes fréquentes : clé de contrôle fausse, numéro absent de la base du magasin, code déjà utilisé par un autre produit. La première se voit tout de suite — le lecteur signale une erreur de format.",
          "La deuxième est organisationnelle : le code est bon, mais le produit manque au catalogue. La troisième arrive avec la génération manuelle, quand un fabricant invente des numéros et obtient des doublons.",
          "C'est pourquoi le commerce prend un GTIN auprès de GS1 : le numéro est alors unique au monde et n'a pas à être négocié avec chaque magasin.",
        ],
      },
      {
        heading: "Son propre code sans GS1",
        paragraphs: [
          "Le suivi interne n'exige aucune inscription. Les préfixes 02 et 20–29 sont réservés à l'usage interne : ces codes ne vont pas en magasin, mais fonctionnent parfaitement en entrepôt et en inventaire.",
          "Si le produit reste dans l'entreprise, n'importe quels numéros conviennent — il faut seulement calculer la clé et éviter les répétitions. Qrix calcule la clé automatiquement.",
        ],
      },
    ],
    faq: [
      {
        q: "Où obtenir un GTIN pour un produit ?",
        a: "Auprès de GS1 : l'organisation délivre le préfixe et tient le registre. En Russie, GS1 Russia ; ailleurs, l'antenne locale de GS1.",
      },
      {
        q: "Peut-on calculer la clé à la main ?",
        a: "Oui, avec les poids 1 et 3 : la somme des chiffres aux positions impaires plus trois fois celle aux positions paires, puis complément à dix. Qrix le fait tout seul.",
      },
      {
        q: "Que se passe-t-il si la clé ne correspond pas ?",
        a: "Le lecteur signale une erreur de format et la caisse refuse le produit. Le code doit être réimprimé : la vérification est intégrée au format.",
      },
      {
        q: "L'EAN-13 est-il obligatoire en magasin ?",
        a: "Pour vendre en magasin et pour le marquage, oui — on utilise un GTIN. Pour des besoins internes, vous pouvez imprimer vos propres codes dans les plages réservées.",
      },
    ],
    cta: "Créer un code-barres",
    ctaHref: "/barcode",
  },
  {
    slug: "datamatrix-i-markirovka",
    group: "barcode",
    title: "DataMatrix et marquage : la différence avec le QR",
    description:
      "Ce qu'est le DataMatrix, pourquoi la traçabilité l'utilise, en quoi il diffère d'un QR et pourquoi deux codes cohabitent parfois sur un emballage.",
    h1: "DataMatrix et marquage : la différence avec le QR",
    lede: "Sur une boîte de médicament ou un paquet de cigarettes, il y a souvent non pas un QR mais un petit carré de points. C'est le DataMatrix, choisi pour le marquage.",
    demo: {
      value: "0104601234567893215QRIX",
      kind: "qr",
      label: "La même chaîne de marquage, mais en QR pour qu'un téléphone la lise",
    },
    sections: [
      {
        heading: "Ce qu'est le DataMatrix",
        paragraphs: [
          "Le DataMatrix est un code bidimensionnel comme le QR, mais de géométrie différente : il a des côtés pleins en équerre qui servent au lecteur à trouver l'orientation, et les données sont dans une grille dense de points.",
          "À volume égal, le DataMatrix est plus compact que le QR, d'où son choix pour les petits emballages : ampoules, paquets de cigarettes, étiquettes de bijoux. Un carré d'un centimètre contient un numéro de série.",
        ],
      },
      {
        heading: "Pourquoi le marquage l'utilise",
        paragraphs: [
          "Le marquage trace le produit de l'usine à la caisse. Le code porte non seulement le numéro d'article mais le numéro de série de ce paquet précis, donc deux paquets identiques diffèrent.",
          "C'est ce qui sert contre la contrefaçon et pour la comptabilité : à la vente, le code est consommé et le même paquet ne peut plus être vendu. D'où le DataMatrix avec numéro de série unique.",
        ],
      },
      {
        heading: "En quoi il diffère du QR",
        paragraphs: [
          "Tous les téléphones lisent le QR ; peu lisent le DataMatrix. L'appareil photo de l'iPhone ne le reconnaît pas toujours, alors que les lecteurs de marquage lisent les deux.",
          "Le QR encode souvent un lien ou du texte, le DataMatrix de marquage porte une structure stricte : identifiant d'article, numéro de série, code de vérification. Ce n'est pas du texte libre mais des champs de longueur fixe.",
          "Autre différence : la taille et la densité. Le DataMatrix s'imprime très petit, là où un QR avec les mêmes données demanderait plus de place.",
        ],
      },
      {
        heading: "Pourquoi deux codes sur un emballage",
        paragraphs: [
          "Souvent, un DataMatrix de marquage et un QR vers le site de la marque cohabitent. Le premier sert à l'État et à la caisse, le second au client qui veut en savoir plus.",
          "Ce sont deux métiers et on ne peut pas les fusionner : le marquage exige un numéro de série immuable, alors qu'un lien peut changer. Les fabricants impriment donc les deux.",
        ],
      },
    ],
    faq: [
      {
        q: "Le DataMatrix, est-ce la même chose que le QR ?",
        a: "Non. C'est un autre format bidimensionnel, avec une autre géométrie et une autre structure de données. Les lecteurs lisent souvent les deux, les téléphones seulement le QR.",
      },
      {
        q: "Peut-on utiliser le DataMatrix pour son propre suivi ?",
        a: "Oui, mais il faut un lecteur qui le lise : la caméra d'un téléphone n'y arrive pas toujours. Pour un usage interne, QR ou Code 128 est plus simple.",
      },
      {
        q: "Qu'est-ce qu'un code de marquage ?",
        a: "Une chaîne avec l'identifiant d'article, un numéro de série et un code de vérification. Elle est apposée sur l'emballage et consommée à la vente.",
      },
      {
        q: "Pourquoi QR et DataMatrix sur le même emballage ?",
        a: "Deux métiers : le DataMatrix sert la traçabilité et la caisse, le QR sert le client qui veut la page de la marque ou la notice.",
      },
    ],
    cta: "Créer un QR code",
    ctaHref: "/",
  },
  {
    slug: "chto-skaner-uznaet",
    title: "Ce qu'un scan révèle de la personne derrière le QR",
    description:
      "Ce qui est visible lors d'un scan statique ou dynamique : quelles données sont collectées, pourquoi un hachage d'IP, des cookies, et si l'on peut identifier une personne.",
    h1: "Ce qu'un scan révèle de la personne derrière le QR",
    lede: "Un scan est une requête, pas une surveillance. Mais un code dynamique en sait plus qu'un statique, et il importe de savoir ce qui entre dans les statistiques.",
    demo: {
      value: "https://qr-ix.com/d/example",
      label: "Un code dynamique : le serveur voit une visite, pas une personne",
    },
    sections: [
      {
        heading: "Un code statique ne transmet rien",
        paragraphs: [
          "Tant que la personne n'ouvre pas le lien, rien ne se passe : un QR est une image, pas une balise. Le téléphone l'analyse localement, et avant l'ouverture de l'adresse personne n'apprend quoi que ce soit.",
          "Même après la visite, le serveur voit une requête ordinaire : l'adresse de la page, le type de navigateur, une région approximative par IP. C'est identique à une saisie manuelle — le QR n'ajoute rien.",
        ],
      },
      {
        heading: "Un code dynamique sait qu'une visite a eu lieu",
        paragraphs: [
          "Un code dynamique pointe vers le domaine du service, et la redirection passe par un serveur. Le service connaît donc l'heure, le pays d'après un en-tête et le type d'appareil. Tout cela s'agrège en statistiques : combien de scans, d'où, sur téléphone ou ordinateur.",
          "Compter les scans uniques demande un identifiant. Deux voies : poser un cookie — ou hacher l'IP avec le jour. Qrix choisit la seconde : pas de cookies, et le hachage change chaque jour, donc la visite d'hier ne se relie pas à celle d'aujourd'hui.",
        ],
      },
      {
        heading: "Ce qu'on ne peut pas savoir",
        paragraphs: [
          "Le code ne connaît ni nom, ni téléphone, ni position exacte. Il n'accède pas aux contacts et ne lit pas le téléphone : cela demande des autorisations que personne n'accorde en scannant.",
          "Le pays vient de l'IP et peut être faux : un VPN affiche un autre pays, un opérateur mobile la ville de son nœud. « D'où vient le scan » est donc un indice, pas un fait.",
          "Et l'essentiel : le code n'est pas un traceur en soi. Le suivi n'apparaît que si un service collecte délibérément plus que nécessaire.",
        ],
      },
      {
        heading: "Comment choisir un service",
        paragraphs: [
          "Demandez ce qui est stocké : IP brutes ou hachage, cookies ou non, transfert à des partenaires, durée de conservation. Un bon service répond dans sa documentation, pas après un message au support.",
          "Si les statistiques ne servent à rien, un code statique est toujours plus privé : il ne quitte pas l'image. S'il en faut, gardez le minimum — jour, pays, appareil.",
        ],
      },
    ],
    faq: [
      {
        q: "Un QR peut-il tracer une personne ?",
        a: "Le code ne contient rien sur la personne. Un code dynamique révèle une visite anonyme, mais pas une identité, un téléphone ou un lieu exact.",
      },
      {
        q: "Qrix stocke-t-il les adresses IP ?",
        a: "Non. Les scans uniques sont comptés avec un hachage de l'adresse, d'un sel et du jour — l'IP n'est ni conservée ni reconstructible.",
      },
      {
        q: "Pourquoi utiliser des cookies au scan ?",
        a: "Souvent pour relier plusieurs visites d'une même personne. Qrix n'en pose pas : un hachage quotidien suffit à un compteur de scans.",
      },
      {
        q: "Que voit le propriétaire du code ?",
        a: "Le nombre de scans par jour, les pays et les types d'appareil. Aucune donnée personnelle : impossible d'isoler une personne précise.",
      },
    ],
    cta: "Créer un code",
    ctaHref: "/",
  },
];

export const fr: LandingBundle = { chrome, pages };
