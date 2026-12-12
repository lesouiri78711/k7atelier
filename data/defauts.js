window.BASE_DEFAUTS={
 "148077": {
  "avertissement": "L’échappement et le volet peuvent être extrêmement chauds : laisser refroidir complètement avant toute inspection. Couper le contact et débrancher la batterie avant de déconnecter un actionneur si la procédure le demande. Ne pas forcer le volet à la main, ne pas travailler près d’une pièce mobile moteur tournant et ne pas lancer une régénération forcée du filtre à particules sans procédure adaptée.",
  "causes": [
   "Volet ou tringlerie grippé par la suie, la corrosion ou un dépôt, empêchant le mouvement demandé.",
   "Connecteur ou faisceau de l’actionneur endommagé, débranché ou exposé à la chaleur.",
   "Actionneur électrique ou capteur de position défaillant, si ces éléments sont présents sur cette version.",
   "Défaut d’alimentation, de masse ou de commande de l’actionneur.",
   "Sur un montage pneumatique, tuyau débranché ou fuyard, ou électrovanne défectueuse.",
   "Calculateur ou logiciel en cause, seulement après contrôle des éléments précédents."
  ],
  "code": "148077",
  "difficulte": 4,
  "effacement": "Avec le K7, sauvegarder les défauts et les données figées. Après réparation, effacer les défauts du calculateur d’injection, couper le contact environ 30 secondes puis remettre le contact. Si le K7 le permet, exécuter le test d’actionneur ou l’apprentissage prévu ; sinon effectuer un essai dans les conditions de fonctionnement correspondant au défaut. Relire immédiatement puis après l’essai. Ne pas effectuer de régénération forcée du filtre à particules pour tenter d’effacer le code.",
  "etapes": [
   {
    "detail": "Confirmer la motorisation, le montage du volet et le statut du défaut dans le K7. Relever les défauts associés d’échappement ou de filtre à particules avant effacement.",
    "titre": "Confirmer le montage et les défauts associés"
   },
   {
    "detail": "Moteur froid, repérer le volet et son actionneur selon la documentation. Examiner le connecteur, les fils exposés à la chaleur, la tringlerie visible et les éventuelles durites de commande.",
    "titre": "Inspecter le mécanisme à froid"
   },
   {
    "detail": "Lancer le test d’actionneur du K7 si disponible et observer la commande ainsi que le retour de position. Ne pas mettre les doigts dans le mécanisme et ne pas forcer le volet pour compenser un blocage.",
    "titre": "Tester la commande du volet"
   },
   {
    "detail": "Si l’actionneur ne répond pas, contrôler son alimentation, sa masse et ses circuits de commande selon le schéma. Sur un système pneumatique, vérifier les durites et la commande avec un outil approprié, sans modifier les réglages.",
    "titre": "Vérifier les circuits de commande"
   },
   {
    "detail": "Nettoyer uniquement si la procédure de réparation le permet et sans détériorer le volet ni son capteur. Si l’actionneur ou le volet intégré est bloqué ou défaillant, remplacer l’ensemble approprié au montage.",
    "titre": "Réparer ou remplacer l’élément confirmé"
   },
   {
    "detail": "Effectuer l’apprentissage ou l’adaptation demandé par le K7 après remplacement. Contrôler le mouvement lors d’un nouveau test d’actionneur et vérifier l’absence de défauts associés.",
    "titre": "Effectuer l’adaptation et vérifier"
   }
  ],
  "gravite": "à vérifier rapidement",
  "outils": [
   "Outil de diagnostic K7 compatible Renault avec test d’actionneur si disponible",
   "Multimètre et schéma électrique du moteur",
   "Lampe d’inspection et outils à main",
   "Pompe à dépression manuelle uniquement si le montage est pneumatique et si la procédure le prévoit"
  ],
  "pieces": [
   "Ne pas commander avant d’avoir identifié si le volet et l’actionneur sont séparés ou intégrés sur cette version.",
   "Actionneur seul, lorsqu’il est disponible séparément : environ 100 à 350 €.",
   "Volet ou ensemble de volet avec actionneur : environ 250 à 800 €, parfois davantage selon le montage.",
   "Connecteur, durite ou réparation de faisceau : environ 10 à 100 € de matériel."
  ],
  "signification": "Le calculateur attend une réponse du volet d’air d’échappement et ne reçoit pas le mouvement ou le retour attendu dans le délai prévu. Selon la motorisation, la commande peut être électrique ou pneumatique et le volet peut être vendu séparément ou intégré à un ensemble. Le code seul ne permet pas de conclure que le volet est à remplacer.",
  "symptomes": [
   "Témoin moteur ou message d’anomalie.",
   "Perte de puissance ou fonctionnement en mode dégradé sur certaines versions.",
   "Régénérations du filtre à particules perturbées, si le montage et la stratégie moteur sont concernés.",
   "Aucun symptôme net si le défaut est intermittent."
  ],
  "systeme": "Commande du volet d’air d’échappement et gestion moteur",
  "temps_min": 150,
  "tests": [
   {
    "attendu": "Le volet suit les commandes sans blocage ni retard anormal ; le retour de position suit la consigne. Les unités et plages de position varient selon le moteur : comparer aux valeurs du K7 ou de la documentation, pas à une valeur générique.",
    "nom": "Test d’actionneur et retour de position",
    "outil": "K7",
    "procedure": "Moteur arrêté si le test le permet, lancer la commande d’ouverture et de fermeture prévue. Observer le mouvement à distance et comparer la consigne au retour affiché."
   },
   {
    "attendu": "Connecteur correctement verrouillé, fils intacts et absence de dépôt ou de corrosion bloquant visiblement la tringlerie. Le volet ne doit pas être forcé pour effectuer ce contrôle.",
    "nom": "Inspection mécanique et du faisceau",
    "outil": "Lampe d’inspection et outils à main",
    "procedure": "Échappement entièrement refroidi, inspecter le mécanisme accessible, le connecteur et le faisceau. Rechercher suie abondante, corrosion, jeu anormal ou pièce cassée."
   },
   {
    "attendu": "Alimentation, masse et commande conformes au schéma. Si le système est pneumatique, la dépression doit être présente et la durite doit tenir le contrôle prévu par la procédure ; aucune valeur universelle ne s’applique.",
    "nom": "Contrôle électrique ou pneumatique",
    "outil": "Multimètre, schéma électrique et, si nécessaire, pompe à dépression",
    "procedure": "Identifier d’abord le type de commande. Mesurer uniquement les broches prescrites ou tester les durites selon la documentation, sans injecter d’air comprimé ni alimenter directement un actionneur inconnu."
   }
  ],
  "titre": "Volet d’échappement sans réponse attendue",
  "validation": [
   "Le volet et son actionneur se déplacent conformément au test d’actionneur ou à la procédure prévue pour cette motorisation.",
   "Le faisceau, les alimentations et, le cas échéant, la commande pneumatique sont conformes.",
   "L’apprentissage demandé a été réalisé et le code ne revient pas après cycle de contact, test et relecture."
  ],
  "video_query": "Renault Mégane 3 Scénic 3 volet d’échappement défaut 148077 diagnostic actionneur"
 },
 "405168": {
  "avertissement": "Le capteur d’angle concerne la direction et les fonctions ESP/ABS. Pour toute dépose du volant, de la colonne ou d’un élément proche de l’airbag : couper le contact, débrancher la borne négative de la batterie et attendre au moins 10 minutes, ou le délai indiqué par la revue technique. Ne jamais tester au multimètre un circuit ou connecteur pyrotechnique d’airbag. Si le volant est décentré ou si le freinage paraît anormal, ne faites pas d’essai routier.",
  "causes": [
   "Apprentissage du capteur perdu après une batterie débranchée, une réparation ou une géométrie.",
   "Volant ou roues avant pas exactement centrés, notamment après un réglage de parallélisme.",
   "Défaut du capteur d’angle ou du contacteur tournant, selon le montage du véhicule.",
   "Connecteur ou faisceau de la colonne mal raccordé ou endommagé.",
   "Tension batterie faible ou défaut associé dans le calculateur ABS/ESP."
  ],
  "code": "405168",
  "difficulte": 3,
  "effacement": "Avec le K7, mettre le contact sans démarrer, sélectionner le véhicule puis le calculateur ABS/ESP et enregistrer le relevé initial. Après réparation et apprentissage, effacer le défaut dans ce calculateur. Couper le contact 30 secondes, redémarrer, vérifier l’angle volant en données réelles puis effectuer un court essai prudent si aucun voyant rouge ni anomalie de freinage n’est présent. Relire le calculateur : le défaut ne doit pas réapparaître comme présent. Si le K7 ne propose pas la fonction d’apprentissage Renault, utiliser CLIP ou un outil compatible.",
  "etapes": [
   {
    "detail": "Sur un sol plat, roues avant droites, vérifier que le volant est visuellement centré. Contrôler aussi la pression des pneus et rechercher un défaut évident de géométrie.",
    "titre": "Centrer les roues"
   },
   {
    "detail": "Avec le K7 ou CLIP, lire le calculateur ABS/ESP et les données réelles du capteur. Noter les autres défauts avant tout effacement.",
    "titre": "Confirmer le défaut"
   },
   {
    "detail": "Si l’angle affiché n’est pas proche de zéro alors que les roues et le volant sont réellement droits, lancer la fonction d’apprentissage ou de calibration du capteur, véhicule immobile et selon les consignes affichées par l’outil.",
    "titre": "Effectuer l’apprentissage"
   },
   {
    "detail": "Si l’apprentissage échoue, vérifier la tension batterie et les connecteurs accessibles. Ne pas déposer le volant ou le contacteur tournant sans appliquer la procédure de sécurité airbag.",
    "titre": "Rechercher un défaut électrique"
   },
   {
    "detail": "Si la valeur reste incohérente ou saute, faire contrôler le capteur, le contacteur tournant et le faisceau. Remplacer une pièce uniquement après confirmation et avec la référence correspondant au VIN.",
    "titre": "Réparer si nécessaire"
   },
   {
    "detail": "Effacer le défaut, couper puis remettre le contact, vérifier les données d’angle et valider les voyants ABS/ESP avant un essai routier prudent.",
    "titre": "Contrôler après réparation"
   }
  ],
  "gravite": "À vérifier rapidement : l’ESP et certaines fonctions d’assistance au freinage peuvent être indisponibles. Si un voyant rouge de freinage est allumé ou si le freinage est anormal, arrêt immédiat.",
  "outils": [
   "K7 compatible Renault ou Renault CLIP, avec lecture des données réelles et fonction d’apprentissage",
   "Chargeur ou maintien de tension adapté au diagnostic, si la batterie est faible",
   "Revue technique correspondant au véhicule et au VIN"
  ],
  "pieces": [
   "Aucune si l’apprentissage suffit.",
   "Capteur d’angle ou ensemble contacteur tournant selon version : environ 100 à 350 € en adaptable, davantage en pièce d’origine ; vérifier le montage par VIN.",
   "Réparation de faisceau ou connecteur : coût variable, souvent surtout lié au temps de diagnostic."
  ],
  "signification": "D’après le libellé fourni, le calculateur ABS/ESP signale que l’apprentissage ou la valeur de référence du capteur d’angle du volant est absent(e) ou invalide. L’interprétation exacte du sous-code doit être confirmée dans le calculateur et avec le libellé Renault complet.",
  "symptomes": [
   "Voyant ABS, ESP ou antipatinage allumé.",
   "Message de défaut électronique ou ESP au tableau de bord.",
   "Aides à la stabilité désactivées ou fonctionnement irrégulier.",
   "Valeur d’angle volant non nulle alors que les roues sont droites."
  ],
  "systeme": "ABS/ESP – capteur d’angle de volant et direction assistée selon version",
  "temps_min": 60,
  "tests": [
   {
    "attendu": "Roues et volant droits : angle proche de 0°. Une tolérance indicative de quelques degrés est courante, mais la tolérance exacte doit être vérifiée dans la documentation Renault.",
    "nom": "Lecture de l’angle volant",
    "outil": "K7 compatible Renault ou CLIP",
    "procedure": "Sur sol plat, roues avant droites, afficher la donnée d’angle volant dans le calculateur ABS/ESP et la comparer au centrage réel."
   },
   {
    "attendu": "La valeur évolue de façon continue, sans coupure ni saut pendant la rotation du volant.",
    "nom": "Contrôle de variation du capteur",
    "outil": "K7 ou CLIP",
    "procedure": "Véhicule immobile, observer la donnée d’angle en tournant lentement le volant de part et d’autre, sans forcer en butée."
   },
   {
    "attendu": "Batterie suffisamment chargée pour le diagnostic ; à titre indicatif, environ 12,4 à 12,8 V moteur arrêté, à confirmer selon l’état et la température de la batterie.",
    "nom": "Contrôle de tension batterie",
    "outil": "Multimètre sur la batterie uniquement",
    "procedure": "Mesurer aux bornes de la batterie, sans toucher aux connecteurs d’airbag ni à un circuit pyrotechnique."
   }
  ],
  "titre": "Apprentissage du capteur d’angle volant",
  "validation": [
   "L’apprentissage se termine sans message d’échec.",
   "L’angle affiché est proche de zéro lorsque les roues sont droites et varie sans saut.",
   "Les voyants ABS/ESP concernés s’éteignent après le cycle prévu.",
   "Le défaut ne revient pas comme présent lors de la relecture après contrôle."
  ],
  "video_query": "Renault Mégane 3 Scénic 3 apprentissage capteur angle volant CLIP ABS ESP"
 },
 "516879": {
  "avertissement": "Avant toute intervention sur le freinage ou ses connecteurs, relevez d’abord les défauts, immobilisez le véhicule et calez les roues. Pour une intervention électrique, coupez le contact, débranchez la borne négative de la batterie selon la procédure et attendez le délai indiqué dans la revue technique. Ne mesurez jamais au multimètre un circuit pyrotechnique d’airbag ou de prétensionneur. Ne déposez jamais le moteur de frein de parking sans consigne explicite de la procédure constructeur.",
  "causes": [
   "Événement enregistré parce que le véhicule a bougé pendant une demande de serrage maximal; vérifiez d’abord les conditions dans lesquelles le code est apparu.",
   "Cause commune possible avec les autres défauts : batterie faible, masse défectueuse ou communication ABS intermittente, empêchant une commande fiable.",
   "Frein de parking insuffisamment efficace, réglage ou usure du mécanisme arrière selon la version du véhicule.",
   "Défaut du faisceau, du mécanisme ou du système de frein de parking, à confirmer par les contrôles adaptés.",
   "Défaut interne du calculateur, moins probable avant contrôle des alimentations et du système mécanique."
  ],
  "code": "516879",
  "difficulte": 3,
  "effacement": "Avec le K7, sauvegardez le contexte du défaut avant effacement. Après contrôle de la tenue du véhicule et réparation de toute anomalie, effacez les défauts du frein de parking et des calculateurs associés. Relisez après plusieurs cycles de contact et vérifiez le fonctionnement à l’arrêt, véhicule calé. Si le défaut revient lors d’une commande normale, ne vous contentez pas de l’effacer.",
  "etapes": [
   {
    "detail": "Confirmez le libellé exact et le statut du code dans le K7. Notez les autres défauts présents et les conditions d’apparition si elles sont disponibles.",
    "titre": "Confirmer le contexte"
   },
   {
    "detail": "Sur sol plat, immobilisez le véhicule, engagez une vitesse ou la position P selon le cas et calez les roues. Vérifiez qu’il n’a pas simplement roulé pendant la demande de serrage.",
    "titre": "Sécuriser le véhicule"
   },
   {
    "detail": "Contrôlez batterie, cosses et masses, puis vérifiez que le K7 communique avec l’ABS et le frein de parking.",
    "titre": "Vérifier la cause électrique commune"
   },
   {
    "detail": "Si le véhicule ne tient pas, faites contrôler l’efficacité du freinage arrière, l’usure et le mécanisme selon la version. Ne démontez pas le moteur de frein de parking.",
    "titre": "Contrôler la tenue mécanique"
   },
   {
    "detail": "Une fois la cause identifiée et corrigée, effacez avec le K7 et vérifiez les fonctions de serrage et desserrage uniquement selon les consignes de l’outil.",
    "titre": "Réparer et vérifier la commande"
   }
  ],
  "gravite": "À vérifier rapidement. Arrêt immédiat et immobilisation avec cales si le frein de parking ne retient pas le véhicule.",
  "outils": [
   "K7 avec fonctions de diagnostic du frein de parking",
   "Cales de roues",
   "Testeur de batterie ou multimètre",
   "Équipement de levage adapté et chandelles si une inspection mécanique est nécessaire",
   "Documentation de réparation correspondant à la version du véhicule"
  ],
  "pieces": [
   "Batterie 12 V, si testée faible : environ 100 à 250 €",
   "Câble, connecteur ou élément de masse : environ 10 à 100 € de pièces",
   "Éléments de frein arrière, selon usure et version : prix variable, souvent plusieurs dizaines à quelques centaines d’euros",
   "Actionneur ou calculateur de frein de parking : plusieurs centaines d’euros; remplacement uniquement après diagnostic"
  ],
  "signification": "Le libellé fourni indique un mouvement du véhicule alors qu’un serrage maximal du frein de parking était demandé ou considéré actif. Selon la version du calculateur et le K7, ce code peut refléter un événement détecté plutôt qu’une pièce précise en panne. Il faut vérifier que le véhicule était réellement immobilisé et rechercher une cause commune électrique avant toute intervention mécanique.",
  "symptomes": [
   "Le véhicule peut bouger malgré une demande de serrage du frein de parking",
   "Alerte ou défaut mémorisé après stationnement sur une pente ou mouvement du véhicule",
   "Serrage ou desserrage anormal du frein de parking",
   "Codes ABS ou réseau associés pouvant perturber le diagnostic"
  ],
  "systeme": "Frein de parking électrique et contrôle de mouvement du véhicule",
  "temps_min": 60,
  "tests": [
   {
    "attendu": "Le code est identifié comme présent, mémorisé ou événementiel; les autres défauts associés sont relevés avant effacement.",
    "nom": "État du code et contexte",
    "outil": "K7",
    "procedure": "Lisez le calculateur de frein de parking et consultez le libellé exact, le statut et les défauts associés."
   },
   {
    "attendu": "Sur sol plat, roues calées, le véhicule reste immobile lorsque le frein de parking est appliqué selon la procédure; ne réalisez pas ce contrôle en pente.",
    "nom": "Contrôle statique de tenue",
    "outil": "Cales de roues et observation",
    "procedure": "Immobilisez le véhicule, calez les roues et vérifiez sa tenue sans vous placer dans sa trajectoire. En cas de doute, ne provoquez pas de mouvement volontaire."
   },
   {
    "attendu": "Batterie généralement autour de 12,4 à 12,7 V au repos lorsqu’elle est chargée; la communication ABS et frein de parking est stable au K7.",
    "nom": "Alimentation et communication",
    "outil": "Multimètre ou testeur de batterie et K7",
    "procedure": "Testez la batterie et vérifiez au K7 que l’ABS et le frein de parking communiquent sans interruption."
   },
   {
    "attendu": "Aucune usure, dégradation ou anomalie évidente; l’efficacité réelle doit être confirmée par une méthode de contrôle appropriée si la tenue est douteuse.",
    "nom": "Inspection mécanique arrière",
    "outil": "Équipement de levage adapté et inspection visuelle",
    "procedure": "Si nécessaire, levez le véhicule en sécurité sur chandelles et inspectez les éléments accessibles du frein arrière selon la documentation. Ne déposez pas le moteur de frein."
   }
  ],
  "titre": "Mouvement détecté au serrage maximal",
  "validation": [
   "Le véhicule reste immobilisé lors d’un contrôle statique sûr, roues calées.",
   "Le frein de parking serre et se desserre normalement selon la procédure du K7.",
   "Le code 516879 ne revient pas après effacement et relecture, et aucun défaut ABS ou réseau actuel ne subsiste."
  ],
  "video_query": "Renault Mégane 3 Scénic 3 516879 frein de parking mouvement véhicule serrage maximal diagnostic"
 },
 "921412": {
  "avertissement": "Les feux arrière sont un équipement de sécurité et doivent fonctionner avant de circuler de nuit ou par faible visibilité. Pour les mesures, utilisez un multimètre à haute impédance ; une lampe témoin puissante peut endommager une sortie électronique de l’UPC.",
  "causes": [
   "Fil du feu de position gauche en contact avec une alimentation +12 V permanente ou un autre circuit",
   "Connecteur de feu ou platine oxydé, humide, fondu ou mal monté",
   "Ampoule, bloc optique ou équipement LED inadapté ou défectueux selon la version",
   "Faisceau de remorque, attelage ou réparation antérieure créant un retour de courant",
   "Sortie UPC endommagée, après vérification du feu et du faisceau"
  ],
  "code": "921412",
  "difficulte": 2,
  "effacement": "Au K7, enregistrez le rapport puis effacez le défaut dans l’UPC qui le signale. Commandez les feux de position, vérifiez le fonctionnement gauche/droite et relisez le statut au K7. Si le défaut revient présent, contrôlez le circuit avant de remplacer le bloc optique ou l’UPC.",
  "etapes": [
   {
    "detail": "Vérifiez quels feux sont concernés sur cette carrosserie et cette version, puis contrôlez ampoule ou bloc optique, platine, prise et présence d’humidité ou de traces de chauffe.",
    "titre": "Localiser le feu concerné"
   },
   {
    "detail": "Contact coupé, inspectez le faisceau dans le coffre, au passage de carrosserie et près de l’attelage éventuel. Recherchez pincement, frottement, épissure ou fil ajouté.",
    "titre": "Inspecter le faisceau arrière"
   },
   {
    "detail": "Avec le K7, commandez les feux si la fonction est disponible. Mesurez la sortie avec un multimètre, en tenant compte d’éventuelles impulsions de diagnostic ou d’une commande modulée.",
    "titre": "Contrôler la sortie UPC"
   },
   {
    "detail": "Batterie débranchée et circuit isolé selon le schéma, recherchez un contact du fil de position avec un +12 V non prévu. Ne faites pas de mesure de résistance sur un circuit alimenté.",
    "titre": "Rechercher le court-circuit"
   },
   {
    "detail": "Remplacez une ampoule ou une pièce seulement si le contrôle confirme sa défaillance. Réparez les fils avec une connexion étanche adaptée à l’arrière du véhicule.",
    "titre": "Réparer le circuit"
   }
  ],
  "gravite": "À vérifier rapidement ; ne circulez pas de nuit ou par faible visibilité sans feux arrière fonctionnels.",
  "outils": [
   "Valise K7 avec accès UPC et commande des actionneurs si disponible",
   "Multimètre numérique à haute impédance",
   "Schéma électrique de la version",
   "Outils de dépose de garniture et matériel de réparation de faisceau automobile"
  ],
  "pieces": [
   "Ampoule compatible : environ 2 à 10 €",
   "Platine ou connecteur de feu : environ 10 à 50 €",
   "Bloc optique arrière : environ 30 à 200 € selon carrosserie et technologie",
   "Réparation de faisceau : environ 5 à 60 €"
  ],
  "signification": "L’UPC détecte une tension vers le +12 V sur le circuit du feu de position arrière gauche alors qu’elle n’est pas attendue dans l’état de commande considéré. Un retour de courant, un fil en contact avec une alimentation ou une sortie UPC défaillante sont possibles.",
  "symptomes": [
   "Feu de position arrière gauche allumé en permanence ou fonctionnement anormal",
   "Feu qui ne s’allume pas malgré la commande",
   "Feu arrière qui s’allume en même temps qu’un autre éclairage",
   "Défaut UPC enregistré même si l’anomalie est intermittente"
  ],
  "systeme": "Éclairage extérieur arrière gauche — circuit de feu de position et sortie surveillée par l’UPC.",
  "temps_min": 45,
  "tests": [
   {
    "attendu": "Feu gauche fonctionnel et comparable au feu droit ; connecteur sec, broches propres, sans plastique fondu ni corrosion.",
    "nom": "Contrôle visuel et fonctionnel",
    "outil": "Observation et commande des feux",
    "procedure": "Allumez les feux de position et comparez les côtés. Contrôlez le bloc optique, la platine et le connecteur, en tenant compte des variantes d’ampoules ou de LED."
   },
   {
    "attendu": "Sortie proche de 0 V lorsque la commande est arrêtée et proche de la tension batterie lorsqu’elle est activée, sous réserve d’impulsions de diagnostic ou d’une commande modulée.",
    "nom": "Tension de sortie",
    "outil": "Multimètre à haute impédance et K7",
    "procedure": "Mesurez au connecteur pendant une commande arrêtée puis activée. Comparez au feu droit et aux états K7 ; évitez toute lampe témoin de forte puissance."
   },
   {
    "attendu": "Circuit sans continuité vers un +12 V non prévu lorsque les composants sont isolés ; valeur et points de contrôle à suivre sur le schéma de la version.",
    "nom": "Recherche de court-circuit au +12 V",
    "outil": "Multimètre et schéma électrique",
    "procedure": "Coupez le contact, débranchez la batterie et isolez les composants concernés. Vérifiez l’isolement du fil de sortie par rapport aux alimentations voisines."
   },
   {
    "attendu": "Le défaut suit éventuellement l’ampoule ou la pièce permutée si elle est identique et compatible ; sinon, le faisceau ou la sortie reste à examiner.",
    "nom": "Permutation d’une pièce identique",
    "outil": "Outils de dépose",
    "procedure": "Si les deux côtés utilisent des pièces strictement identiques, permutez uniquement l’ampoule ou l’élément concerné, puis vérifiez si le symptôme change de côté."
   }
  ],
  "titre": "Feu de position arrière gauche : court-circuit au +12 V",
  "validation": [
   "Le feu arrière gauche s’allume et s’éteint avec la commande.",
   "Aucun retour d’éclairage anormal ni échauffement de connecteur n’est observé.",
   "Le défaut 921412 ne revient pas présent après effacement et commande des feux.",
   "Les autres feux arrière et feux stop restent fonctionnels."
  ],
  "video_query": "Renault Mégane 3 Scenic 3 feu arrière gauche court circuit +12V UPC diagnostic"
 },
 "926864": {
  "avertissement": "ESM désigne généralement la gestion intelligente de l’énergie, mais vérifiez le nom exact du calculateur et le libellé complet dans le K7 : l’acronyme peut dépendre de la version. Ne remplacez pas batterie, capteur ou alternateur sur ce seul code.",
  "causes": [
   "Batterie déchargée, vieillissante ou de technologie/capacité inadaptée au véhicule",
   "Connectique ou capteur de batterie, s’il est présent, encrassé, desserré ou défectueux",
   "Défaut de masse ou de tension perturbant les informations de gestion d’énergie",
   "Communication ou retour alternateur invalide, notamment si le code 920F81 est également présent",
   "Calculateur ou paramétrage de gestion d’énergie défectueux, à envisager après contrôles électriques"
  ],
  "code": "926864",
  "difficulte": 3,
  "effacement": "Au K7, sauvegardez le rapport et vérifiez le calculateur identifié comme ESM ainsi que son libellé complet. Après contrôle de la batterie et des connexions, effacez le défaut dans ce calculateur, coupez puis remettez le contact et relisez les états. Si le code revient, relevez les données de batterie et d’alternateur avant toute remise à zéro ou remplacement.",
  "etapes": [
   {
    "detail": "Confirmez dans le K7 le nom complet du calculateur ESM et les défauts associés. Traitez en priorité les défauts de batterie ou de liaison alternateur présents en même temps.",
    "titre": "Identifier l’ESM concerné"
   },
   {
    "detail": "Contrôlez l’âge, le type, l’état de charge et le serrage des bornes de batterie. Rechargez une batterie faible avant de conclure à une panne de gestion d’énergie.",
    "titre": "Tester la batterie"
   },
   {
    "detail": "Inspectez les masses et, si le véhicule en est équipé, le capteur/connecteur fixé à la borne négative ou au câble de batterie. Ne shuntez pas le capteur.",
    "titre": "Inspecter le capteur et les masses"
   },
   {
    "detail": "Comparez la tension batterie mesurée à celle affichée au K7, puis observez les paramètres de charge et leur cohérence avec les consommateurs activés. Les valeurs dépendent de la stratégie de charge de la version.",
    "titre": "Comparer les mesures"
   },
   {
    "detail": "Réparez le défaut confirmé, puis effacez et relisez le code. Après remplacement de batterie, appliquez uniquement la procédure d’enregistrement ou d’initialisation prévue pour cette version si le K7 l’indique.",
    "titre": "Réparer et réinitialiser"
   }
  ],
  "gravite": "À vérifier rapidement, surtout si un voyant de charge, un démarrage difficile ou une batterie qui se décharge est présent.",
  "outils": [
   "Valise K7 avec accès au calculateur ESM et aux données de batterie",
   "Multimètre numérique",
   "Testeur de batterie",
   "Schéma électrique de la version"
  ],
  "pieces": [
   "Batterie de spécification adaptée : environ 100 à 250 €",
   "Capteur de batterie, s’il est monté sur cette version : environ 50 à 180 €",
   "Connectique ou réparation de masse : environ 5 à 80 €",
   "Alternateur : environ 180 à 500 € si les tests confirment sa défaillance"
  ],
  "signification": "Le calculateur identifié comme ESM reçoit ou calcule un signal jugé non plausible. Sur les versions où ESM désigne la gestion intelligente de l’énergie, cela concerne généralement l’état de la batterie ou la charge ; le libellé exact et les composants surveillés doivent être confirmés dans le K7.",
  "symptomes": [
   "Défaut mémorisé sans symptôme apparent",
   "Démarrage lent ou batterie régulièrement déchargée",
   "Voyant de charge ou tension de charge variable",
   "Défauts électriques associés, notamment de liaison alternateur"
  ],
  "systeme": "Gestion d’énergie ESM — batterie, charge alternateur et capteur de batterie éventuel ; confirmer l’identification exacte dans le K7.",
  "temps_min": 75,
  "tests": [
   {
    "attendu": "Après repos, environ 12,4 à 12,8 V pour une batterie correctement chargée ; une valeur inférieure à environ 12,2 V justifie une recharge et un test avant diagnostic complémentaire. Repères indicatifs.",
    "nom": "Tension au repos",
    "outil": "Multimètre",
    "procedure": "Mesurez directement aux bornes de la batterie après repos, puis comparez avec le paramètre de tension batterie lu au K7."
   },
   {
    "attendu": "La tension indiquée par le calculateur doit être proche de la mesure aux bornes ; un écart important doit faire rechercher une chute de tension ou un défaut de mesure.",
    "nom": "Cohérence de la mesure ESM",
    "outil": "K7 et multimètre",
    "procedure": "Contact mis, comparez la tension affichée dans les paramètres ESM à la tension mesurée à la batterie. Notez les conditions et les écarts avant d’effacer le code."
   },
   {
    "attendu": "Tension de charge cohérente avec la consigne et les conditions du véhicule. Une plage courante est approximativement 13,5 à 14,8 V, mais une gestion intelligente peut la faire varier ; la documentation de la version prime.",
    "nom": "Charge alternateur",
    "outil": "Multimètre et K7",
    "procedure": "Moteur tournant, observez la mesure aux bornes avec puis sans consommateurs, en lisant en parallèle la demande et le retour de charge au K7."
   },
   {
    "attendu": "Masses et connecteurs propres, serrés et sans échauffement ; si un capteur de batterie est monté, ses valeurs doivent être cohérentes et son état reconnu valide au K7.",
    "nom": "Inspection du capteur de batterie",
    "outil": "Inspection visuelle et K7",
    "procedure": "Vérifiez la borne négative, le faisceau et le capteur éventuel. Consultez les états du K7 ; ne débranchez ou ne shuntez pas le capteur sans la procédure adaptée."
   }
  ],
  "titre": "ESM : signal de gestion d’énergie non plausible",
  "validation": [
   "Le calculateur et le libellé ESM ont été confirmés au K7.",
   "La batterie et les connexions sont en bon état.",
   "Les données de tension et de charge sont cohérentes avec les mesures et les consignes.",
   "Le code 926864 ne revient pas présent après effacement et nouvel essai."
  ],
  "video_query": "Renault Mégane 3 Scenic 3 ESM gestion énergie batterie alternateur diagnostic"
 },
 "953511": {
  "avertissement": "Si la dépose de garniture de porte est nécessaire, coupez le contact, débranchez la borne négative de batterie et attendez au moins 10 minutes, ou le délai indiqué par la revue technique, avant de travailler près d’un airbag latéral. Ne débranchez ni ne testez au multimètre un connecteur ou circuit pyrotechnique, généralement repéré par une couleur spécifique. N’effectuez aucune mesure au hasard dans le faisceau de porte.",
  "causes": [
   "Capteur optique de poignée encrassé, masqué, humide ou endommagé.",
   "Connecteur du capteur ou de la poignée mal engagé, oxydé ou infiltré d’eau.",
   "Faisceau de porte coupé ou fragilisé dans le passage entre la caisse et la porte.",
   "Poignée ou capteur non compatible après remplacement, ou montage incorrect.",
   "Défaut d’alimentation, de masse ou d’entrée UCH, à confirmer après contrôle du capteur et du faisceau."
  ],
  "code": "953511",
  "difficulte": 3,
  "effacement": "Dans K7, relever le statut du défaut et les paramètres d’accès mains libres avant effacement. Effacer dans l’UCH, couper le contact environ 30 secondes, remettre le contact et reproduire plusieurs demandes d’accès en utilisant la poignée conducteur comme prévu. Relire ensuite l’UCH. Si le défaut revient, contrôler le capteur et son faisceau ; s’il reste absent, vérifier de nouveau après verrouillage et déverrouillage du véhicule.",
  "etapes": [
   {
    "detail": "Vérifier que le véhicule est équipé de la fonction concernée et que la clé est présente et reconnue. Nettoyer et sécher la zone optique de la poignée sans produit agressif.",
    "titre": "Vérifier la poignée"
   },
   {
    "detail": "Avec K7, rechercher les paramètres de poignée ou de capteur optique de la porte conducteur. Reproduire la demande d’accès mains libres et observer si l’état change.",
    "titre": "Confirmer le signal"
   },
   {
    "detail": "Inspecter d’abord le faisceau visible et le passage entre caisse et porte. Rechercher pincement, gaine rompue, traces d’eau ou réparation antérieure.",
    "titre": "Inspecter le faisceau"
   },
   {
    "detail": "Si l’accès au connecteur impose de déposer la garniture, appliquer la consigne batterie et délai d’attente. Déposer les garnitures avec des outils adaptés, sans tirer sur les fils ni toucher aux connecteurs pyrotechniques.",
    "titre": "Accéder au connecteur"
   },
   {
    "detail": "Vérifier le verrouillage et l’état des broches du connecteur. Si une mesure est nécessaire, utiliser le schéma correspondant et ne contrôler que les broches du capteur identifiées ; l’alimentation peut varier selon la version.",
    "titre": "Contrôler le circuit"
   },
   {
    "detail": "Remplacer le capteur ou la poignée équipée uniquement si les essais confirment la panne. Selon la version, le capteur peut être intégré à la poignée et ne pas être fourni séparément.",
    "titre": "Remplacer la pièce confirmée"
   },
   {
    "detail": "Remonter sans pincer le faisceau, rebrancher les éléments selon la procédure, puis effacer et relire le défaut avec K7 après plusieurs essais d’accès.",
    "titre": "Remonter et valider"
   }
  ],
  "gravite": "À vérifier rapidement si l’accès mains libres ou l’alarme est perturbé. Si la porte ne ferme pas ou ne se verrouille pas correctement, ne laissez pas le véhicule sans surveillance et faites réparer rapidement.",
  "outils": [
   "Outil de diagnostic K7 capable de lire les paramètres de l’UCH",
   "Lampe d’inspection",
   "Outils de dépose de garniture non agressifs",
   "Multimètre numérique, uniquement pour les bornes identifiées au schéma et jamais sur un circuit pyrotechnique",
   "Gants et protection des garnitures"
  ],
  "pieces": [
   "Capteur optique, s’il est vendu séparément pour cette version : environ 30 à 100 €",
   "Poignée extérieure avec capteur intégré, selon version : environ 80 à 250 €",
   "Connecteur ou réparation de faisceau : environ 10 à 50 €"
  ],
  "signification": "L’UCH a détecté une anomalie électrique sur le circuit du capteur optique de la porte conducteur, utilisé par la fonction d’accès mains libres selon l’équipement. Le défaut peut concerner le capteur, son alimentation, son connecteur ou le faisceau ; il ne prouve pas que la poignée complète est défectueuse. Confirmer le libellé exact et les paramètres dans K7 pour la version identifiée.",
  "symptomes": [
   "Ouverture mains libres de la porte conducteur intermittente ou impossible.",
   "Détection de la main ou de la demande d’accès absente.",
   "Message de défaut ou anomalie d’accès mains libres, selon l’équipement.",
   "Défaut mémorisé sans symptôme lorsque l’accès est utilisé avec la télécommande."
  ],
  "systeme": "UCH et système d’accès mains libres : capteur optique de poignée de porte conducteur",
  "temps_min": 90,
  "tests": [
   {
    "attendu": "Le paramètre correspondant change lors d’une demande d’accès ou de l’action prescrite par la fonction. Si K7 ne propose pas ce paramètre, noter cette limite et poursuivre avec le contrôle du faisceau selon le schéma.",
    "nom": "Lecture du capteur dans K7",
    "outil": "K7",
    "procedure": "Afficher les paramètres de poignée ou de capteur optique dans l’UCH. Avec la clé reconnue et dans les conditions normales de fonctionnement, reproduire plusieurs fois la demande d’accès à la porte conducteur."
   },
   {
    "attendu": "Pas de saleté, d’eau stagnante, de fissure ni de dommage visible ; la zone optique n’est pas masquée par un accessoire ou un dépôt.",
    "nom": "Inspection de la zone optique",
    "outil": "Lampe d’inspection",
    "procedure": "Examiner et nettoyer délicatement la zone du capteur sur la poignée. Refaire l’essai d’accès sans démonter la porte."
   },
   {
    "attendu": "Connecteur verrouillé, broches propres et faisceau sans coupure apparente. Toute mesure doit correspondre au schéma de cette version ; l’alimentation peut être de 5 V, proche de la tension batterie ou pulsée selon le montage.",
    "nom": "Inspection du connecteur et du faisceau",
    "outil": "Lampe, outils de garniture et schéma électrique",
    "procedure": "Après mise en sécurité et délai d’attente si la garniture est déposée, inspecter le connecteur du capteur et le passage de faisceau vers la porte. Ne pas sonder de broche non identifiée ni aucun circuit pyrotechnique."
   }
  ],
  "titre": "Capteur optique de porte conducteur",
  "validation": [
   "La fonction d’accès mains libres conducteur répond de façon répétable dans les conditions normales d’utilisation.",
   "Le paramètre de capteur, s’il est disponible dans K7, réagit à la demande d’accès.",
   "Le connecteur et le faisceau restent correctement fixés, sans pincement après remontage.",
   "Le code 953511 ne revient pas après effacement, cycle d’accès et relecture de l’UCH."
  ],
  "video_query": "Renault Mégane 3 poignée conducteur capteur optique mains libres diagnostic remplacement"
 },
 "953711": {
  "avertissement": "Si la dépose de garniture de porte est nécessaire, coupez le contact, débranchez la borne négative de batterie et attendez au moins 10 minutes, ou le délai indiqué par la revue technique, avant de travailler près d’un airbag latéral. Ne débranchez ni ne testez au multimètre un connecteur ou circuit pyrotechnique, généralement repéré par une couleur spécifique. Ne sondez pas le faisceau de porte sans schéma électrique.",
  "causes": [
   "Capteur optique de poignée encrassé, humide, masqué ou défectueux.",
   "Connecteur de capteur mal engagé, oxydé ou infiltré d’eau.",
   "Faisceau de la porte arrière gauche coupé ou fragilisé dans le passage entre la caisse et la porte.",
   "Poignée ou capteur remplacé par une pièce incompatible, ou montage incorrect.",
   "Défaut d’alimentation, de masse ou d’entrée UCH, après vérification du capteur et du faisceau."
  ],
  "code": "953711",
  "difficulte": 3,
  "effacement": "Avec K7, relever le statut et les paramètres de la porte arrière gauche avant effacement. Effacer dans l’UCH, couper le contact environ 30 secondes, remettre le contact et tester la fonction d’accès de cette porte si le véhicule en est équipé. Verrouiller puis déverrouiller le véhicule, refaire l’essai et relire l’UCH. Si le code revient, le défaut est encore présent ; vérifier notamment la compatibilité de la poignée et le faisceau de porte.",
  "etapes": [
   {
    "detail": "Confirmer que la porte arrière gauche est équipée du capteur et de la fonction d’accès concernés. Nettoyer et sécher la zone optique de la poignée, puis refaire un essai avec la clé reconnue.",
    "titre": "Vérifier l’équipement et la poignée"
   },
   {
    "detail": "Dans K7, rechercher l’état du capteur ou de la poignée arrière gauche. Comparer son comportement à celui d’une porte équipée et fonctionnelle, dans les mêmes conditions.",
    "titre": "Lire le signal dans K7"
   },
   {
    "detail": "Inspecter le faisceau visible entre caisse et porte, en portant une attention particulière aux zones pliées. Rechercher gaine cassée, fils étirés, humidité ou traces de réparation.",
    "titre": "Inspecter le faisceau"
   },
   {
    "detail": "Pour accéder au connecteur, déposer la garniture seulement après coupure de la batterie et respect du délai d’attente. Éviter les zones et connecteurs pyrotechniques ; ne pas tirer sur la garniture si elle reste retenue.",
    "titre": "Accéder au capteur"
   },
   {
    "detail": "Vérifier le verrouillage, l’état des broches et la continuité des fils uniquement selon le schéma électrique de cette version. Les caractéristiques d’alimentation peuvent différer ; ne pas appliquer de tension externe au capteur.",
    "titre": "Contrôler le circuit"
   },
   {
    "detail": "Remplacer le capteur ou la poignée complète seulement après confirmation du défaut. Vérifier la compatibilité de la pièce avec la porte arrière gauche et l’équipement mains libres du véhicule.",
    "titre": "Remplacer la pièce confirmée"
   },
   {
    "detail": "Remonter soigneusement la garniture et le faisceau, sans pincement. Effacer le code puis effectuer plusieurs cycles de verrouillage et d’accès avant une nouvelle lecture.",
    "titre": "Remonter et valider"
   }
  ],
  "gravite": "À vérifier rapidement si l’accès mains libres ou la sécurisation de la porte est perturbé. Si la porte ne ferme pas ou ne se verrouille pas, ne laissez pas le véhicule sans surveillance et faites réparer rapidement.",
  "outils": [
   "Outil de diagnostic K7 capable de lire les paramètres de l’UCH",
   "Lampe d’inspection",
   "Outils de dépose de garniture non agressifs",
   "Multimètre numérique, uniquement sur les bornes identifiées au schéma et jamais sur un circuit pyrotechnique",
   "Schéma électrique correspondant à l’équipement du véhicule"
  ],
  "pieces": [
   "Capteur optique, s’il est fourni séparément pour cette version : environ 30 à 100 €",
   "Poignée de porte avec capteur intégré : environ 80 à 250 €",
   "Connecteur ou réparation de faisceau : environ 10 à 50 €"
  ],
  "signification": "L’UCH a détecté une anomalie électrique sur le circuit du capteur optique de la porte arrière gauche, si cette porte est équipée de la fonction correspondante. Le défaut peut venir du capteur, de la poignée, du connecteur ou du faisceau. Vérifier l’équipement réel et le libellé exact dans K7 : le code seul ne justifie pas le remplacement de la poignée.",
  "symptomes": [
   "Accès mains libres de la porte arrière gauche indisponible ou intermittent, si la fonction est présente.",
   "Détection de la demande d’accès différente de celle des autres portes équipées.",
   "Message ou défaut d’accès mémorisé dans l’UCH.",
   "Aucun symptôme si la porte est utilisée uniquement avec la télécommande."
  ],
  "systeme": "UCH et système d’accès mains libres : capteur optique de la porte arrière gauche",
  "temps_min": 90,
  "tests": [
   {
    "attendu": "Le paramètre du capteur change lors de la demande d’accès prévue pour cette porte. À défaut de paramètre disponible dans K7, ne pas conclure à une panne de capteur sans contrôle électrique complémentaire.",
    "nom": "Lecture du capteur dans K7",
    "outil": "K7",
    "procedure": "Afficher les paramètres d’accès de la porte arrière gauche dans l’UCH. Avec la clé reconnue et la porte dans les conditions normales, reproduire plusieurs fois la demande d’accès correspondant à l’équipement."
   },
   {
    "attendu": "Zone optique propre, sèche et non masquée ; poignée sans fissure ni dommage visible.",
    "nom": "Inspection de la poignée",
    "outil": "Lampe d’inspection",
    "procedure": "Examiner la poignée et sa zone optique, nettoyer délicatement si nécessaire puis refaire l’essai. Vérifier aussi que la porte est correctement fermée."
   },
   {
    "attendu": "Connecteur verrouillé et broches propres ; faisceau sans coupure visible. Toute tension mesurée doit être conforme au schéma de cette version, car elle peut être fixe ou pulsée.",
    "nom": "Inspection du circuit de porte",
    "outil": "Lampe, outils de garniture et schéma électrique",
    "procedure": "Après mise en sécurité et délai d’attente avant dépose de garniture, inspecter le connecteur du capteur et le faisceau dans le passage de porte. N’effectuer aucune mesure sur une broche non identifiée ou un circuit pyrotechnique."
   }
  ],
  "titre": "Capteur optique de porte arrière gauche",
  "validation": [
   "La fonction d’accès de la porte arrière gauche répond correctement si le véhicule en est équipé.",
   "Le signal observé dans K7, s’il est disponible, réagit comme celui d’une porte fonctionnelle équivalente.",
   "La porte ferme et se verrouille normalement ; le faisceau est correctement repositionné.",
   "Le code 953711 ne revient pas après effacement, cycles d’accès et relecture de l’UCH."
  ],
  "video_query": "Renault Mégane 3 Scénic 3 porte arrière gauche capteur poignée mains libres diagnostic"
 },
 "956123": {
  "avertissement": "Ne jamais shunter le contacteur pour faire démarrer le véhicule : il participe à l’autorisation de démarrage et à la détection de l’embrayage.",
  "causes": [
   "Contacteur de pédale d’embrayage usé, défectueux ou mal réglé.",
   "Contacteur déplacé, pédale qui revient mal ou butée de pédale manquante ou endommagée.",
   "Connecteur desserré, oxydé ou broche repoussée.",
   "Fil coupé ou frotté dans le faisceau entre le contacteur et le calculateur concerné.",
   "Défaut d’entrée UCH ou d’un autre calculateur, à envisager seulement après les contrôles du circuit."
  ],
  "code": "956123",
  "difficulte": 2,
  "effacement": "Avec K7, identifier le véhicule puis ouvrir l’UCH et relever le code, son statut et les paramètres disponibles avant tout effacement. Effacer le défaut, couper le contact environ 30 secondes, remettre le contact et vérifier les états pédale relâchée puis enfoncée. Effectuer un démarrage normal, couper puis remettre le contact et relire l’UCH. Si le code revient immédiatement ou après plusieurs manœuvres, il est encore présent ; s’il reste absent, le défaut était mémorisé ou intermittent.",
  "etapes": [
   {
    "detail": "Véhicule immobilisé, moteur arrêté et frein de stationnement serré, vérifier que la pédale revient librement et que sa butée est présente. Ne pas intervenir sur le contacteur en forçant la pédale.",
    "titre": "Contrôler la pédale"
   },
   {
    "detail": "Avec K7, observer le paramètre de contacteur d’embrayage en relâchant puis en enfonçant lentement la pédale. Si plusieurs états sont affichés, les relever tous.",
    "titre": "Confirmer le défaut"
   },
   {
    "detail": "Contact coupé, inspecter le connecteur et le faisceau visible : verrouillage, humidité, corrosion, fils étirés ou frottés. Réparer une connexion détériorée avant de remplacer une pièce.",
    "titre": "Inspecter le circuit"
   },
   {
    "detail": "Si le signal ne change pas, déposer le contacteur selon la procédure correspondant au montage. Vérifier son actionnement et son réglage ; ne pas supposer une position de réglage universelle, certains contacteurs s’ajustent lors de la pose.",
    "titre": "Vérifier le contacteur"
   },
   {
    "detail": "Remplacer le contacteur s’il est défectueux ou impossible à régler. Monter la pièce adaptée à la version et régler ou initialiser son positionnement conformément à la revue technique.",
    "titre": "Remplacer et régler"
   },
   {
    "detail": "Effacer le défaut avec K7, vérifier à nouveau le changement d’état et faire un démarrage normal. Ne pas essayer de démarrer en contournant le contacteur.",
    "titre": "Contrôler après réparation"
   }
  ],
  "gravite": "À vérifier rapidement. Si le véhicule ne démarre pas ou si le régulateur de vitesse fonctionne de façon anormale, ne pas compter sur ces fonctions avant réparation.",
  "outils": [
   "Outil de diagnostic K7 compatible avec la lecture des paramètres UCH",
   "Lampe d’inspection",
   "Tournevis ou douille adaptés selon le montage",
   "Multimètre pour le circuit basse tension ordinaire, uniquement avec le schéma électrique et sans mesurer un circuit pyrotechnique"
  ],
  "pieces": [
   "Contacteur de pédale d’embrayage : environ 15 à 60 € selon version et qualité",
   "Butée ou clip de pédale, si cassé : environ 2 à 15 €",
   "Connecteur ou réparation de faisceau : environ 5 à 40 € selon l’étendue"
  ],
  "signification": "Le calculateur a détecté une anomalie électrique sur le circuit du contacteur de fin de course d’embrayage : signal absent, incohérent ou ne changeant pas comme attendu. Le code ne prouve pas à lui seul que le contacteur est à remplacer ; le libellé et le sous-type exacts peuvent varier selon la version d’UCH et doivent être confirmés dans K7 avec l’identification du véhicule.",
  "symptomes": [
   "Démarrage impossible ou autorisation de démarrage aléatoire sur une boîte manuelle.",
   "Régulateur ou limiteur de vitesse indisponible, ou comportement inhabituel.",
   "Voyant ou message de défaut au tableau de bord, selon la version.",
   "Défaut mémorisé sans symptôme évident."
  ],
  "systeme": "UCH et circuit de détection de la pédale d’embrayage / autorisation de démarrage",
  "temps_min": 60,
  "tests": [
   {
    "attendu": "L’état indiqué change nettement entre pédale relâchée et pédale enfoncée. Si K7 affiche deux contacts, chacun doit suivre la logique indiquée pour le véhicule.",
    "nom": "État du contacteur dans K7",
    "outil": "K7",
    "procedure": "Contact mis, moteur arrêté, afficher les paramètres de pédale d’embrayage dans l’UCH ou le calculateur qui les reçoit. Actionner lentement la pédale plusieurs fois et noter les états."
   },
   {
    "attendu": "La pédale revient sans accrochage ; la butée est présente et le contacteur est maintenu dans sa position prévue.",
    "nom": "Inspection mécanique",
    "outil": "Lampe d’inspection",
    "procedure": "Éclairer la zone au-dessus de la pédale. Vérifier la course, le retour de pédale, la butée et la fixation du contacteur, sans tirer sur les fils."
   },
   {
    "attendu": "Le contact doit passer de l’état ouvert à fermé, ou l’inverse, selon la voie et le schéma du véhicule ; aucune valeur de broche universelle ne doit être supposée.",
    "nom": "Contrôle du contacteur déposé",
    "outil": "Multimètre en ohmmètre et schéma électrique",
    "procedure": "Débrancher le contacteur, puis mesurer uniquement ses bornes identifiées sur le schéma en actionnant son piston. Comparer les états à la documentation ; ne pas mesurer sur un circuit pyrotechnique."
   }
  ],
  "titre": "Contacteur d’embrayage : signal absent ou incohérent",
  "validation": [
   "Dans K7, l’état de pédale change à chaque actionnement et reste stable pédale relâchée ou enfoncée.",
   "Le démarrage normal fonctionne de façon répétable.",
   "Le régulateur ou limiteur, s’il est équipé, ne présente plus d’anomalie liée à la pédale.",
   "Le code 956123 ne revient pas après un cycle de contact et une nouvelle lecture de l’UCH."
  ],
  "video_query": "Renault Mégane 3 Scénic 3 diagnostic remplacement contacteur pédale embrayage réglage"
 },
 "957015": {
  "avertissement": "Si aucun feu stop ne s’allume, ne circulez pas : faites réparer le véhicule sur place ou remorquer. Avant de manipuler un connecteur, coupez le contact, débranchez la borne négative de batterie et attendez au moins 10 minutes, ou le délai prescrit par la revue technique. Pour les mesures alimentées, reconnectez la batterie uniquement une fois les connecteurs et la zone de travail sécurisés. Ne testez jamais au multimètre un circuit pyrotechnique d’airbag ni ses connecteurs.",
  "causes": [
   "Contacteur de pédale de frein défectueux, mal réglé ou connecteur mal engagé.",
   "Ampoule ou bloc de feu stop défectueux, selon l’équipement du véhicule.",
   "Fusible, alimentation ou masse défaillante.",
   "Faisceau endommagé, connecteur oxydé ou réparation antérieure incorrecte, notamment vers le hayon ou un attelage.",
   "Défaut de commande UCH ou d’un autre calculateur, après vérification des éléments précédents."
  ],
  "code": "957015",
  "difficulte": 2,
  "effacement": "Avec K7, relever d’abord le statut du défaut dans l’UCH et les états du contacteur de frein. Après réparation, effacer le défaut, couper le contact environ 30 secondes, remettre le contact et actionner plusieurs fois la pédale. Vérifier physiquement les feux stop avec une aide, puis relire l’UCH et, si nécessaire, le calculateur indiqué par K7. Un défaut qui revient est encore présent ; un code absent après ces essais est effacé, mais il faut confirmer le bon fonctionnement des feux avant de rouler.",
  "etapes": [
   {
    "detail": "Véhicule immobilisé et contact coupé, faire contrôler par une autre personne les feux stop gauche, droit et central pendant l’actionnement de la pédale. Noter précisément ceux qui restent éteints ou allumés.",
    "titre": "Vérifier les feux stop"
   },
   {
    "detail": "Avec K7, afficher les états du contacteur de frein si disponibles. Ils doivent évoluer lorsque la pédale est relâchée puis enfoncée. Un état correct dans K7 ne garantit pas à lui seul que les lampes et leur faisceau sont bons.",
    "titre": "Lire l’entrée de frein"
   },
   {
    "detail": "Consulter le schéma électrique correspondant au véhicule, puis vérifier le fusible concerné et l’état des ampoules ou du bloc optique. Ne pas remplacer un fusible par un calibre supérieur.",
    "titre": "Contrôler fusible et lampes"
   },
   {
    "detail": "Après mise en sécurité, inspecter les prises, masses et fils des blocs arrière, ainsi que le faisceau d’attelage s’il existe. Rechercher humidité, corrosion, échauffement ou fils pincés.",
    "titre": "Inspecter les connexions"
   },
   {
    "detail": "Si l’entrée frein ne change pas dans K7, contrôler le contacteur, son réglage et son circuit selon le schéma. Le remplacer seulement si le signal ou le contrôle électrique confirme sa défaillance.",
    "titre": "Contrôler le contacteur"
   },
   {
    "detail": "Réparer ou remplacer uniquement l’élément confirmé défectueux. Rebrancher et fixer les connecteurs, puis vérifier les trois feux stop avant l’effacement et la relecture du défaut.",
    "titre": "Réparer et vérifier"
   }
  ],
  "gravite": "Arrêt immédiat si les feux stop sont tous inopérants ou restent allumés. Si une seule lampe est en défaut et que les autres fonctionnent, à vérifier rapidement ; réparer avant de reprendre un usage normal.",
  "outils": [
   "Outil de diagnostic K7 compatible avec l’UCH",
   "Lampe d’inspection",
   "Multimètre numérique pour les circuits 12 V ordinaires, avec schéma électrique",
   "Outils de dépose de garniture ou de bloc optique adaptés",
   "Aide pour observer les feux pendant l’actionnement de la pédale"
  ],
  "pieces": [
   "Ampoule de feu stop, si remplaçable : environ 2 à 10 €",
   "Contacteur de pédale de frein : environ 10 à 40 €",
   "Fusible du calibre spécifié : environ 1 à 5 €",
   "Bloc optique complet, selon version : environ 30 à 180 €",
   "Connecteur ou réparation de faisceau : environ 5 à 50 € selon l’étendue"
  ],
  "signification": "Le calculateur a détecté une anomalie électrique sur le circuit des feux stop ou son signal de commande : circuit ouvert, court-circuit ou état incohérent selon la version. Le code ne désigne pas automatiquement une ampoule ou un contacteur. Vérifier dans K7 quel calculateur a mémorisé le défaut et suivre le schéma propre au véhicule.",
  "symptomes": [
   "Un ou plusieurs feux stop ne s’allument pas ou restent allumés.",
   "Régulateur ou limiteur de vitesse indisponible, selon la version.",
   "Message ou voyant de défaut électrique.",
   "Aucun symptôme évident si le défaut est intermittent."
  ],
  "systeme": "Éclairage des feux stop et circuit de commande de pédale de frein",
  "temps_min": 45,
  "tests": [
   {
    "attendu": "Les feux stop gauche, droit et central s’allument pédale enfoncée et s’éteignent pédale relâchée, sans clignotement ni délai anormal.",
    "nom": "Contrôle fonctionnel des feux",
    "outil": "Aide et observation visuelle",
    "procedure": "Véhicule immobilisé, contact mis si nécessaire, demander à une personne d’actionner la pédale pendant que vous observez les trois feux. Vérifier aussi qu’ils s’éteignent au relâchement."
   },
   {
    "attendu": "L’état du contacteur affiché par K7 change clairement entre pédale relâchée et pédale enfoncée.",
    "nom": "État du contacteur de frein",
    "outil": "K7",
    "procedure": "Afficher les paramètres de frein dans l’UCH ou le calculateur désigné par K7. Actionner la pédale plusieurs fois et comparer l’état affiché avec le fonctionnement réel des lampes."
   },
   {
    "attendu": "Sur le fusible, continuité présente lorsqu’il est déposé et hors tension ; aucune coupure visible. Un fusible qui grille à nouveau indique un défaut à rechercher, pas un fusible à surdimensionner.",
    "nom": "Contrôle du fusible",
    "outil": "Multimètre en mode continuité",
    "procedure": "Identifier le fusible sur la documentation du véhicule, couper le contact, le déposer et mesurer sa continuité. Ne pas sonder un connecteur d’airbag ou une ligne pyrotechnique."
   },
   {
    "attendu": "Sur l’alimentation de lampe identifiée au schéma, une tension proche de celle de la batterie apparaît pédale enfoncée et disparaît pédale relâchée ; la valeur exacte dépend du montage et du point de mesure.",
    "nom": "Alimentation au bloc optique",
    "outil": "Multimètre numérique et schéma électrique",
    "procedure": "Après sécurisation des connecteurs, effectuer une mesure sur les bornes d’alimentation et de masse identifiées au schéma, avec un assistant actionnant la pédale. Ne pas sonder au hasard les broches ni les fils d’airbag."
   }
  ],
  "titre": "Circuit des feux stop : anomalie électrique",
  "validation": [
   "Les trois feux stop s’allument et s’éteignent correctement à chaque actionnement.",
   "Aucun feu ne reste allumé après relâchement de la pédale.",
   "Les états de pédale vus dans K7 concordent avec le fonctionnement des lampes.",
   "Le code 957015 ne revient pas après effacement, cycle de contact et nouvelle lecture."
  ],
  "video_query": "Renault Mégane 3 Scénic 3 diagnostic feux stop contacteur pédale frein fusible"
 },
 "P250F": {
  "avertissement": "Ce code concerne le niveau d’huile, pas directement sa pression. Si le voyant rouge de pression d’huile s’allume moteur tournant, arrêtez le moteur immédiatement. Ne dépassez jamais le repère MAX.",
  "causes": [
   "Niveau d’huile réellement trop bas, dû à une consommation ou à une fuite",
   "Niveau mesuré incorrectement : véhicule en pente ou contrôle fait trop tôt après l’arrêt",
   "Capteur de niveau d’huile ou son connecteur défaillant, si cette version en est équipée",
   "Faisceau du capteur endommagé ou défaut de l’unité de commande moteur"
  ],
  "code": "P250F",
  "difficulte": 1,
  "effacement": "Avec le K7, sélectionner Hyundai puis le calculateur moteur, lire et enregistrer les défauts avant toute intervention. Après correction, effacer les codes, couper puis remettre le contact et relire le calculateur. Faire un court essai si le niveau est correct, puis relire. Le K7 doit prendre en charge les codes Hyundai du calculateur moteur ; un lecteur OBD générique peut être insuffisant. L’effacement seul ne corrige pas une perte d’huile.",
  "etapes": [
   {
    "detail": "Stationner sur une surface plane, arrêter le moteur et attendre le délai indiqué dans le manuel. Sortir la jauge, l’essuyer, la réintroduire complètement puis la relire. Si le niveau est sous MIN, ne pas faire d’essai routier avant correction.",
    "titre": "Contrôler la jauge"
   },
   {
    "detail": "Si le niveau est bas, ajouter progressivement l’huile de la viscosité et de la spécification prescrites pour le moteur. Attendre puis relire la jauge à chaque ajout ; ne pas verser une quantité supposée correspondant à la différence entre MIN et MAX.",
    "titre": "Rétablir le niveau"
   },
   {
    "detail": "Inspecter le sol, le filtre, le bouchon de vidange, le carter et les zones visibles du moteur. Une fuite importante ou un niveau qui baisse rapidement exige une réparation avant de reprendre la route.",
    "titre": "Rechercher une fuite"
   },
   {
    "detail": "Avec un outil compatible Hyundai, consulter les données disponibles du niveau d’huile et le statut du défaut. La mesure doit être cohérente avec la jauge et ne pas signaler un niveau bas lorsque celui-ci est correct. Toutes les versions n’exposent pas cette donnée.",
    "titre": "Comparer avec les données OBD"
   },
   {
    "detail": "Si le défaut revient malgré un niveau correct, contrôler le capteur et son connecteur d’après le schéma électrique correspondant au VIN et au moteur. Remplacer le capteur seulement après confirmation. Le remplacement peut nécessiter une vidange ou une récupération d’huile selon son montage.",
    "titre": "Réparer le circuit si nécessaire"
   }
  ],
  "gravite": "à vérifier rapidement",
  "outils": [
   "K7 ou outil de diagnostic compatible Hyundai",
   "Chiffon et gants",
   "Huile moteur de la spécification exacte indiquée dans le manuel",
   "Lampe d’inspection",
   "Multimètre et schéma électrique, seulement si le diagnostic du capteur le justifie"
  ],
  "pieces": [
   "Huile moteur adaptée : environ 35 à 90 € selon quantité et marque",
   "Capteur de niveau d’huile, si présent et confirmé défectueux : environ 30 à 150 €",
   "Joint du capteur ou joint de carter, selon montage : environ 5 à 30 €",
   "Réparation d’une fuite : prix très variable selon l’emplacement"
  ],
  "signification": "Le calculateur moteur a détecté un niveau d’huile trop bas. Le code ne signifie pas à lui seul que la pression d’huile est insuffisante. Vérifier la définition affichée par l’outil et l’équipement exact du moteur, car les capteurs et données disponibles peuvent varier selon la version.",
  "symptomes": [
   "Témoin ou message de niveau d’huile, selon l’équipement",
   "Code enregistré sans symptôme évident",
   "Niveau bas à la jauge ou baisse répétée du niveau",
   "Fuite ou consommation d’huile"
  ],
  "systeme": "Lubrification moteur et surveillance du niveau d’huile",
  "temps_min": 30,
  "tests": [
   {
    "attendu": "Niveau entre MIN et MAX. Si le niveau est sous MIN, le code peut correspondre à un manque réel ; au-dessus de MAX, rechercher aussi une erreur de remplissage ou une dilution.",
    "nom": "Contrôle physique du niveau",
    "outil": "Jauge d’huile, chiffon",
    "procedure": "Véhicule à plat, moteur arrêté depuis le délai recommandé par le manuel. Essuyer la jauge, la remettre à fond puis lire le niveau. Répéter une fois pour confirmer."
   },
   {
    "attendu": "La donnée, si disponible, indique un niveau normal cohérent avec la jauge. Une valeur absente ou incohérente peut signifier que le véhicule n’a pas ce capteur ou que son circuit est en défaut.",
    "nom": "Lecture des données moteur",
    "outil": "K7 avec accès Hyundai au calculateur moteur",
    "procedure": "Contact mis, moteur arrêté, lire les paramètres de niveau d’huile et le statut du P250F. Comparer avec le niveau mesuré à la jauge ; vérifier également si le défaut est présent ou mémorisé."
   },
   {
    "attendu": "Pas de fuite visible et pas de baisse anormale lors d’un nouveau contrôle. Une fuite importante ou une baisse rapide n’est pas acceptable.",
    "nom": "Recherche de perte d’huile",
    "outil": "Lampe, carton propre placé sous le véhicule",
    "procedure": "Inspecter le filtre, le bouchon de vidange, le carter et les zones accessibles. Après correction du niveau, contrôler de nouveau après un court fonctionnement, sans laisser tourner le moteur si le témoin rouge de pression est allumé."
   }
  ],
  "titre": "Niveau d’huile moteur trop bas",
  "validation": [
   "Niveau stable entre MIN et MAX, véhicule sur sol plat",
   "Aucune fuite visible et aucune baisse anormale après contrôle ultérieur",
   "P250F absent après effacement et nouvel essai",
   "Aucun témoin rouge de pression d’huile moteur tournant"
  ],
  "video_query": "Hyundai i30 FD P250F oil level too low check oil level sensor"
 },
 "P250C": {
  "avertissement": "Un défaut de circuit peut rendre l’indication de niveau non fiable : contrôlez la jauge avant de continuer à utiliser la voiture. En cas de voyant rouge de pression d’huile, arrêtez le moteur immédiatement.",
  "causes": [
   "Connecteur de capteur débranché, oxydé ou rempli d’huile",
   "Faisceau coupé, frotté ou en court-circuit",
   "Capteur de niveau d’huile défectueux, si le moteur en est équipé",
   "Défaut d’alimentation, de masse ou plus rarement du calculateur moteur",
   "Code mal interprété par un lecteur générique ou lecture du mauvais calculateur"
  ],
  "code": "P250C",
  "difficulte": 3,
  "effacement": "Avec le K7, sélectionner Hyundai puis le calculateur moteur et enregistrer les défauts avant réparation. Après réparation, effacer les codes, couper puis remettre le contact et relire. Vérifier que le P250C ne revient pas immédiatement et après un essai. Le K7 doit pouvoir lire les données Hyundai du moteur ; un lecteur générique peut ne pas identifier correctement un défaut constructeur.",
  "etapes": [
   {
    "detail": "Contrôler d’abord la jauge sur sol plat. Le code concerne le circuit de mesure et ne prouve pas que le niveau d’huile est correct.",
    "titre": "Sécuriser le moteur"
   },
   {
    "detail": "À moteur arrêté, repérer le capteur et son connecteur à l’aide du manuel correspondant au moteur. Vérifier verrouillage, corrosion, huile, broches tordues et frottement du faisceau. Ne pas tirer sur les fils.",
    "titre": "Inspecter le connecteur"
   },
   {
    "detail": "Si un défaut est visible, réparer le câblage avec une méthode automobile adaptée ou remplacer le connecteur endommagé. Protéger le faisceau contre les vibrations et les surfaces chaudes.",
    "titre": "Réparer le faisceau"
   },
   {
    "detail": "Si le défaut reste présent, contrôler alimentation, masse et signal à partir du schéma électrique propre au VIN. Ne pas appliquer une valeur de tension ou une broche trouvée pour un autre moteur.",
    "titre": "Contrôler électriquement"
   },
   {
    "detail": "Remplacer le capteur seulement si le faisceau et les alimentations sont conformes et que le diagnostic le désigne. Selon son emplacement, prévoir une récupération d’huile ou une vidange et un joint neuf.",
    "titre": "Remplacer le capteur si confirmé"
   },
   {
    "detail": "Effacer le code, démarrer et vérifier les données disponibles ainsi que l’absence de fuite. Contrôler de nouveau le niveau après intervention.",
    "titre": "Contrôler après réparation"
   }
  ],
  "gravite": "à vérifier rapidement",
  "outils": [
   "K7 ou outil de diagnostic compatible Hyundai",
   "Multimètre numérique à forte impédance",
   "Schéma électrique correspondant au VIN et au moteur",
   "Lampe d’inspection et petit outillage",
   "Bac de récupération d’huile si la dépose du capteur l’exige"
  ],
  "pieces": [
   "Capteur de niveau d’huile, si présent : environ 30 à 150 €",
   "Connecteur ou réparation de faisceau : environ 10 à 80 €",
   "Joint de capteur : environ 5 à 30 €",
   "Huile et filtre si une vidange est nécessaire : environ 45 à 120 €"
  ],
  "signification": "Le calculateur voit un signal électrique trop bas sur le circuit du capteur de niveau d’huile. Ce n’est pas, à lui seul, un code de pression d’huile. L’équipement varie avec le moteur et le marché : confirmer au VIN que le capteur existe et que le code provient bien du calculateur moteur.",
  "symptomes": [
   "Témoin ou message de niveau d’huile, selon l’équipement",
   "Indication absente ou incohérente",
   "Code enregistré sans symptôme visible",
   "Le P250F peut également apparaître si le calculateur interprète le signal comme un niveau bas"
  ],
  "systeme": "Circuit électrique du capteur de niveau d’huile moteur",
  "temps_min": 90,
  "tests": [
   {
    "attendu": "Niveau réel entre MIN et MAX. Si le niveau est bas, corriger d’abord le manque d’huile avant de conclure à une panne du capteur.",
    "nom": "Vérification indépendante à la jauge",
    "outil": "Jauge d’huile et chiffon",
    "procedure": "Mettre le véhicule à plat, arrêter le moteur et attendre le délai recommandé. Lire la jauge deux fois. Comparer le résultat avec le signal ou le statut affiché au K7."
   },
   {
    "attendu": "Le K7 ne doit pas afficher de défaut actif de circuit et la donnée du capteur, si disponible, doit être cohérente. Une valeur figée ou manifestement impossible justifie un contrôle électrique.",
    "nom": "Lecture du paramètre et du statut",
    "outil": "K7 avec accès au calculateur moteur Hyundai",
    "procedure": "Contact mis, relever le P250C, son statut actif/mémorisé et les paramètres liés au niveau d’huile. Si le K7 ne donne pas accès à ces données, ne pas interpréter l’absence de paramètre comme une panne."
   },
   {
    "attendu": "Connecteur correctement verrouillé, sans broche reculée, corrosion, huile ni fil abîmé. Aucun défaut visible ne doit subsister.",
    "nom": "Inspection du capteur et du faisceau",
    "outil": "Lampe, manuel de réparation",
    "procedure": "Contact coupé, localiser le capteur avec le manuel du moteur. Examiner le connecteur et suivre le faisceau sur les sections accessibles. Ne pas débrancher ou mesurer au hasard sur un calculateur alimenté."
   },
   {
    "attendu": "Alimentation, masse et continuité conformes aux valeurs et broches du schéma Hyundai du véhicule ; aucun court-circuit ni circuit ouvert.",
    "nom": "Contrôle électrique guidé par le schéma",
    "outil": "Multimètre numérique et schéma électrique exact",
    "procedure": "Contact coupé, isoler les éléments selon la procédure du manuel. Vérifier la continuité du faisceau uniquement sur un circuit déconnecté et mesurer les alimentations/signal selon les points de contrôle prescrits. Aucune valeur universelle fiable ne peut être donnée pour tous les moteurs i30 2010."
   }
  ],
  "titre": "Signal de capteur de niveau d’huile trop bas",
  "validation": [
   "Niveau réel d’huile correct et stable",
   "Connecteur et faisceau réparés ou capteur remplacé après confirmation",
   "P250C absent après effacement et nouvel essai",
   "Donnée de niveau cohérente si le calculateur la rend disponible"
  ],
  "video_query": "Hyundai i30 FD P250C oil level sensor circuit diagnosis"
 },
 "P1815": {
  "avertissement": "Ce code concerne normalement une boîte automatique avec mode manuel au levier. Si la voiture est à boîte manuelle, confirmez le code et le calculateur avec un outil Hyundai avant d’acheter une pièce. En cas de patinage, de perte de motricité ou de changements de rapports violents, arrêtez de rouler et faites contrôler la boîte.",
  "causes": [
   "Contacteur du mode manuel +/− du sélecteur défectueux ou encrassé",
   "Connecteur du sélecteur mal branché, oxydé ou endommagé",
   "Faisceau entre le sélecteur et le calculateur de boîte coupé ou en court-circuit",
   "Ensemble de levier/sélecteur usé",
   "Défaut du calculateur de boîte, plus rare"
  ],
  "code": "P1815",
  "difficulte": 3,
  "effacement": "Avec le K7, choisir Hyundai puis le calculateur de transmission automatique/TCM, lire les défauts et les données du sélecteur. Après réparation, effacer les codes dans le TCM, couper puis remettre le contact et vérifier les données du mode manuel. Relire après un essai prudent. Si le K7 n’accède pas au TCM Hyundai, utiliser GDS ou un outil équivalent ; l’effacement moteur seul ne suffit pas.",
  "etapes": [
   {
    "detail": "Confirmer le libellé exact avec un outil Hyundai et vérifier que la voiture est bien équipée de la boîte automatique concernée. Enregistrer le statut du défaut avant effacement.",
    "titre": "Confirmer le code"
   },
   {
    "detail": "Contact coupé, inspecter le sélecteur et son connecteur accessible : verrouillage, humidité, broches déformées et fils pincés. Ne pas démonter le levier avant d’avoir confirmé la panne.",
    "titre": "Inspecter le sélecteur"
   },
   {
    "detail": "Avec le K7, observer les données du mode manuel et actionner doucement le levier en position D vers + puis −, véhicule immobilisé et frein serré. L’état doit changer à chaque demande.",
    "titre": "Tester les demandes + et −"
   },
   {
    "detail": "Si l’état ne change pas, contrôler le contacteur et le faisceau à partir du schéma exact. Pour un contacteur passif, vérifier ouvert/fermé selon le schéma, circuit déconnecté ; ne pas supposer un brochage ou une résistance propre à une autre boîte.",
    "titre": "Contrôler le circuit"
   },
   {
    "detail": "Réparer le câblage ou remplacer le contacteur/l’ensemble sélecteur uniquement si le test l’identifie. Une intervention interne à la boîte ou au TCM doit être confiée à un spécialiste si le diagnostic externe est conforme.",
    "titre": "Réparer la cause confirmée"
   },
   {
    "detail": "Effacer le défaut, vérifier le passage des commandes au K7, puis faire un essai à faible vitesse et dans un endroit sûr. Arrêter l’essai si la boîte patine ou réagit anormalement.",
    "titre": "Valider la réparation"
   }
  ],
  "gravite": "à vérifier rapidement",
  "outils": [
   "K7 ou outil de diagnostic avec accès au TCM Hyundai",
   "Multimètre numérique",
   "Schéma électrique correspondant à la boîte et au VIN",
   "Lampe et petit outillage de garniture"
  ],
  "pieces": [
   "Contacteur de mode manuel, si vendu séparément : environ 30 à 120 €",
   "Ensemble de sélecteur si le contacteur est intégré : environ 100 à 400 €",
   "Réparation de faisceau ou connecteur : environ 10 à 100 €",
   "TCM : environ 250 à 800 € ou davantage, à remplacer uniquement après diagnostic confirmé"
  ],
  "signification": "Sur les versions automatiques équipées d’un mode manuel, P1815 désigne généralement un défaut du circuit de commande du mode manuel du sélecteur. Les codes constructeur peuvent varier selon boîte et logiciel : confirmer le libellé du TCM Hyundai pour le VIN avant toute réparation.",
  "symptomes": [
   "Commandes +/− sans effet",
   "Mode manuel indisponible ou intermittent",
   "Voyant ou message de transmission selon version",
   "Code présent sans symptôme si le défaut est intermittent"
  ],
  "systeme": "Commande électrique du sélecteur de boîte automatique",
  "temps_min": 90,
  "tests": [
   {
    "attendu": "Le calculateur de boîte reconnaît la position du levier et les demandes + et − changent d’état. Un état immobile malgré l’action oriente vers le contacteur ou son circuit.",
    "nom": "Données en direct du sélecteur",
    "outil": "K7 avec accès au TCM Hyundai",
    "procedure": "Véhicule immobilisé sur sol plat, frein de stationnement serré et pied sur le frein, contact mis. Dans les paramètres TCM, relever l’état du mode manuel puis actionner séparément + et −. Ne pas faire cet essai en conduisant."
   },
   {
    "attendu": "Connecteur verrouillé et sec, sans corrosion, broche reculée ou fil pincé.",
    "nom": "Inspection du connecteur",
    "outil": "Lampe et petit outillage",
    "procedure": "Contact coupé, accéder au connecteur du sélecteur selon le manuel. Débrancher uniquement si la procédure le permet, puis inspecter les broches et le faisceau proche."
   },
   {
    "attendu": "Continuité et états ouvert/fermé conformes au schéma exact ; aucune continuité anormale vers la masse ou l’alimentation.",
    "nom": "Test du contacteur et du faisceau",
    "outil": "Multimètre et schéma électrique de la transmission",
    "procedure": "Batterie et calculateur isolés comme prescrit par le manuel, mesurer le contacteur sur les broches indiquées. Si le contacteur est passif, comparer ses états en positions neutre, + et −. Ne pas appliquer ces critères à un capteur électronique sans consigne constructeur."
   }
  ],
  "titre": "Défaut du sélecteur de boîte automatique",
  "validation": [
   "Les états + et − changent correctement dans les données du TCM",
   "Le mode manuel fonctionne sans intermittence",
   "P1815 absent après effacement et nouvel essai",
   "Aucun patinage, choc anormal ou perte de motricité"
  ],
  "video_query": "Hyundai i30 FD P1815 manual mode switch automatic transmission diagnosis"
 },
 "B1102": {
  "avertissement": "Le voyant SRS peut indiquer que les airbags ou prétensionneurs ne fonctionneront pas normalement : faites contrôler rapidement. Pour toute intervention sur le SRS, débranchez la borne négative de batterie, attendez au moins 3 minutes ou le délai supérieur indiqué par le manuel, et ne mesurez jamais au multimètre, à la lampe témoin ou avec un cavalier un circuit pyrotechnique.",
  "causes": [
   "Batterie déchargée ou tension qui s’est effondrée au démarrage",
   "Bornes de batterie ou connexions de masse desserrées ou oxydées",
   "Batterie vieillissante ou défectueuse",
   "Alternateur ou circuit de charge ne maintenant pas une tension correcte",
   "Défaut d’alimentation ou de masse du calculateur SRS, plus rare"
  ],
  "code": "B1102",
  "difficulte": 2,
  "effacement": "Le K7 doit accéder au calculateur SRS Hyundai : un lecteur OBD générique ne peut généralement pas effacer ce code. Après avoir corrigé la tension ou les connexions, sélectionner le SRS, enregistrer puis effacer les défauts. Couper et remettre le contact, vérifier l’extinction normale du voyant et relire le SRS. Ne pas tenter de faire disparaître le code en débranchant simplement la batterie.",
  "etapes": [
   {
    "detail": "Lire le code et son statut dans le calculateur SRS avant de toucher au véhicule. Noter les autres codes associés et les circonstances d’apparition.",
    "titre": "Confirmer le défaut SRS"
   },
   {
    "detail": "Mesurer la batterie directement sur ses bornes, contact coupé et après repos. Une tension nettement inférieure à environ 12,2 V indique généralement une batterie déchargée ; une batterie au repos en bon état est souvent autour de 12,4 à 12,7 V. Ces valeurs sont indicatives.",
    "titre": "Vérifier la batterie"
   },
   {
    "detail": "Contrôler la tension pendant le démarrage et moteur tournant avec un appareil prévu pour la batterie. Une chute vers moins d’environ 9,6 V au démarrage ou une charge durable hors d’environ 13,5 à 14,8 V mérite un contrôle, à confirmer selon température et stratégie de charge.",
    "titre": "Contrôler démarrage et charge"
   },
   {
    "detail": "Contact coupé, inspecter et resserrer les bornes de batterie et les masses principales accessibles. Ne pas confondre ces contrôles avec une mesure sur un faisceau d’airbag.",
    "titre": "Vérifier connexions et masses"
   },
   {
    "detail": "Recharger et tester la batterie ; remplacer la batterie ou réparer le circuit de charge seulement selon le résultat. Si la tension est correcte mais que B1102 revient, faire contrôler les alimentations du calculateur SRS avec la procédure Hyundai.",
    "titre": "Corriger la cause électrique"
   },
   {
    "detail": "Effacer le code avec le K7, vérifier le voyant SRS au cycle de contact puis relire le calculateur.",
    "titre": "Valider le SRS"
   }
  ],
  "gravite": "à vérifier rapidement",
  "outils": [
   "K7 compatible avec le calculateur SRS Hyundai",
   "Multimètre numérique pour mesurer uniquement aux bornes de la batterie",
   "Testeur de batterie ou chargeur adapté",
   "Clés pour bornes de batterie"
  ],
  "pieces": [
   "Batterie adaptée au véhicule : environ 90 à 180 €",
   "Cosses ou câble de masse : environ 10 à 80 €",
   "Alternateur, si confirmé défectueux : environ 250 à 600 € ou davantage",
   "Fusible ou réparation d’alimentation : prix variable selon la panne"
  ],
  "signification": "Le calculateur SRS a enregistré une tension d’alimentation trop basse. Le défaut peut être historique après une batterie faible ou un démarrage difficile ; s’il est actif, le système de retenue peut être dégradé.",
  "symptomes": [
   "Voyant airbag/SRS allumé",
   "Code apparu après une batterie déchargée ou un démarrage avec câbles",
   "Démarrage lent, batterie faible ou autres défauts électriques",
   "Aucun symptôme moteur apparent"
  ],
  "systeme": "Alimentation électrique du système airbag et prétensionneurs SRS",
  "temps_min": 45,
  "tests": [
   {
    "attendu": "À titre indicatif, environ 12,4 à 12,7 V après repos pour une batterie chargée ; moins d’environ 12,2 V suggère une décharge. Charger puis tester une batterie faible avant de condamner une pièce.",
    "nom": "Tension batterie au repos",
    "outil": "Multimètre numérique",
    "procedure": "Contact coupé depuis suffisamment longtemps, placer les pointes uniquement sur les bornes positive et négative de la batterie. Ne toucher à aucun connecteur ou faisceau SRS."
   },
   {
    "attendu": "En règle générale, la tension ne devrait pas s’effondrer durablement sous environ 9,6 V pendant le démarrage ; moteur tournant, une charge conventionnelle se situe souvent autour de 13,5 à 14,8 V. Confirmer avec les spécifications du véhicule.",
    "nom": "Tension au démarrage et alternateur",
    "outil": "Multimètre ou testeur de batterie",
    "procedure": "Mesurer aux bornes de la batterie pendant un démarrage puis moteur tournant. Garder les pointes éloignées des pièces mobiles. Les valeurs dépendent de la température et du système de charge."
   },
   {
    "attendu": "Le K7 indique si le code SRS est actif ou mémorisé et si la tension vue par le calculateur est revenue à une valeur normale selon ses données.",
    "nom": "Lecture des défauts et données SRS",
    "outil": "K7 avec accès au calculateur SRS",
    "procedure": "Contact mis selon les instructions de l’outil, lire le code B1102, son statut et la donnée de tension si disponible. Ne pas effacer avant d’avoir enregistré le résultat et corrigé une éventuelle sous-tension."
   }
  ],
  "titre": "Tension d’alimentation SRS trop basse",
  "validation": [
   "Batterie chargée et testée en bon état",
   "Bornes, masses et charge alternateur conformes aux contrôles",
   "Voyant SRS s’éteint normalement après le contrôle au contact",
   "B1102 absent à la relecture du calculateur SRS"
  ],
  "video_query": "Hyundai i30 2010 B1102 SRS low battery voltage diagnosis"
 },
 "B1346": {
  "avertissement": "Défaut de résistance trop élevée du circuit de l’airbag conducteur, premier étage. Le coussin peut ne pas se déployer comme prévu. Toute intervention SRS exige de débrancher la borne négative de batterie et d’attendre au moins 3 minutes, ou le délai supérieur prescrit par Hyundai. Ne jamais mesurer au multimètre, à la lampe témoin ou avec un cavalier le circuit pyrotechnique. La dépose de l’airbag et les tests avec simulateur SRS sont à confier à un technicien formé.",
  "causes": [
   "Mauvais contact, connecteur mal verrouillé ou fil abîmé dans le circuit de l’airbag conducteur",
   "Câble spiralé du volant (contact tournant) usé ou coupé",
   "Module d’airbag conducteur, premier étage, défectueux",
   "Réparation antérieure incorrecte ou connecteur inadapté",
   "Défaut du calculateur SRS, plus rare"
  ],
  "code": "B1346",
  "difficulte": 5,
  "effacement": "Utiliser le K7 uniquement s’il accède au calculateur SRS Hyundai ; sinon GDS ou outil équivalent. Enregistrer le statut et les données avant réparation. Après remontage complet selon le manuel, effacer le défaut, effectuer un cycle de contact et relire le SRS. Un défaut actif qui revient doit être diagnostiqué ; ne pas le contourner avec une résistance ou un effacement répété.",
  "etapes": [
   {
    "detail": "Confirmer dans le calculateur SRS que le libellé correspond bien à une résistance trop élevée de l’airbag conducteur, premier étage. Enregistrer les codes et déterminer s’ils sont actifs ou mémorisés.",
    "titre": "Confirmer le défaut exact"
   },
   {
    "detail": "Si une intervention SRS est nécessaire, roues droites, contact coupé, clé éloignée et borne négative de batterie débranchée. Attendre au moins 3 minutes ou le délai supérieur du manuel. Ne pas commencer si la procédure du modèle n’est pas disponible.",
    "titre": "Mettre le SRS en sécurité"
   },
   {
    "detail": "Un technicien formé inspecte les connecteurs et le faisceau selon la procédure Hyundai, sans tirer sur les fils ni sonder les broches pyrotechniques. Les connecteurs d’airbag ne doivent pas être nettoyés ou réparés par une méthode improvisée.",
    "titre": "Inspecter sans sonder le circuit"
   },
   {
    "detail": "Le technicien isole la partie en défaut avec l’outil de diagnostic et, uniquement si la procédure constructeur le prévoit, un simulateur SRS Hyundai homologué. Ne jamais fabriquer un simulateur avec une résistance.",
    "titre": "Isoler la partie défectueuse"
   },
   {
    "detail": "Remplacer le câble spiralé, réparer le faisceau selon une méthode agréée ou remplacer le module d’airbag uniquement si le diagnostic l’a confirmé. Une pièce SRS ne se répare pas par soudure ou shunt improvisé.",
    "titre": "Remplacer la pièce confirmée"
   },
   {
    "detail": "Remonter selon le manuel, avec le volant centré et tous les verrouillages remis. Rebrancher la batterie comme prescrit, sans personne assise devant l’airbag, puis contrôler le voyant et relire le SRS.",
    "titre": "Remonter et contrôler"
   }
  ],
  "gravite": "à vérifier rapidement",
  "outils": [
   "K7 avec accès Hyundai au calculateur SRS, ou GDS équivalent",
   "Documentation de réparation SRS correspondant au VIN",
   "Outillage de dépose prévu pour le volant et le module d’airbag",
   "Simulateur SRS Hyundai homologué, réservé à un technicien formé",
   "Aucun multimètre sur le circuit pyrotechnique"
  ],
  "pieces": [
   "Câble spiralé de volant : environ 80 à 250 €",
   "Module d’airbag conducteur : environ 250 à 800 € ou davantage selon disponibilité",
   "Connecteur ou faisceau SRS : environ 30 à 150 €, uniquement selon réparation autorisée",
   "Calculateur SRS : environ 200 à 700 € ou davantage, après diagnostic confirmé"
  ],
  "signification": "Le calculateur SRS détecte une résistance électrique supérieure à la plage admise sur le circuit de l’airbag conducteur, premier étage. Un faux contact ou un câble spiralé interrompu sont des pistes fréquentes, mais le diagnostic doit distinguer le faisceau, le module et le calculateur.",
  "symptomes": [
   "Voyant airbag/SRS allumé",
   "Code actif ou intermittent, parfois après rotation du volant",
   "Aucun symptôme de conduite particulier",
   "Protection de l’airbag conducteur potentiellement indisponible ou dégradée"
  ],
  "systeme": "Airbag conducteur, premier étage, et circuit tournant du volant",
  "temps_min": 120,
  "tests": [
   {
    "attendu": "Le K7 confirme le libellé Hyundai, le statut actif ou mémorisé et les autres défauts SRS associés. Une désignation générique seule ne suffit pas à commander une pièce.",
    "nom": "Lecture du calculateur SRS",
    "outil": "K7 compatible SRS Hyundai ou GDS",
    "procedure": "Lire le calculateur SRS sans effacer les codes. Enregistrer le statut du B1346, les défauts associés et les données disponibles avant toute dépose."
   },
   {
    "attendu": "Aucun faisceau extérieurement pincé ou arraché ; les contrôles visuels ne permettent pas à eux seuls de valider la résistance interne du circuit.",
    "nom": "Inspection visuelle selon procédure SRS",
    "outil": "Manuel Hyundai et outillage adapté",
    "procedure": "Après débranchement de la borne négative et attente d’au moins 3 minutes ou du délai prescrit, un technicien formé examine les éléments accessibles selon le manuel. Ne pas sonder les bornes pyrotechniques, même batterie débranchée."
   },
   {
    "attendu": "Le résultat du test avec simulateur conforme à la procédure permet au technicien de distinguer le faisceau du module d’airbag. Aucune valeur de résistance universelle ne doit être appliquée.",
    "nom": "Test d’isolement avec simulateur homologué",
    "outil": "Simulateur SRS Hyundai homologué et outil de diagnostic constructeur",
    "procedure": "Réservé à un technicien SRS : isoler les éléments et connecter le simulateur uniquement aux points prévus dans la procédure du VIN. Lire le statut au calculateur ; ne jamais utiliser une résistance artisanale, un multimètre ou une lampe témoin."
   }
  ],
  "titre": "Résistance élevée de l’airbag conducteur",
  "validation": [
   "Cause identifiée et pièce ou faisceau réparé selon la procédure Hyundai",
   "Voyant SRS effectuant son contrôle normal puis s’éteignant",
   "B1346 absent à la relecture et après un nouvel essai",
   "Aucun shunt ni résistance de contournement dans le circuit"
  ],
  "video_query": "Hyundai i30 FD B1346 driver airbag high resistance clock spring SRS diagnosis"
 },
 "B1347": {
  "avertissement": "Défaut de résistance trop faible du circuit de l’airbag conducteur, premier étage. Un court-circuit ou un câblage incorrect peut entraîner une défaillance du SRS. Débranchez la borne négative de batterie et attendez au moins 3 minutes, ou le délai supérieur prescrit par Hyundai, avant toute intervention SRS. Ne testez jamais un circuit pyrotechnique au multimètre, à la lampe témoin ou avec un cavalier. La dépose de l’airbag et les tests avec simulateur SRS sont à confier à un technicien formé.",
  "causes": [
   "Fil écrasé, connecteur inadapté ou faisceau en court-circuit",
   "Câble spiralé du volant endommagé intérieurement",
   "Module d’airbag conducteur, premier étage, défectueux ou pièce incorrecte",
   "Réparation antérieure ayant créé un pont électrique",
   "Défaut du calculateur SRS, plus rare"
  ],
  "code": "B1347",
  "difficulte": 5,
  "effacement": "Avec le K7, accéder au calculateur SRS Hyundai ; un lecteur OBD générique ne suffit généralement pas. Enregistrer d’abord les codes et leur statut. Après réparation et remontage complet selon le manuel, effacer le défaut, faire un cycle de contact puis relire le SRS. Si le code est actif ou revient, ne pas utiliser le véhicule en considérant le système comme réparé et ne jamais installer de résistance de contournement.",
  "etapes": [
   {
    "detail": "Confirmer le libellé dans le calculateur SRS et vérifier qu’il s’agit bien d’une résistance trop faible de l’airbag conducteur, premier étage. Noter si le défaut est actif ou mémorisé.",
    "titre": "Confirmer le défaut exact"
   },
   {
    "detail": "Pour toute intervention SRS, couper le contact, éloigner la clé, débrancher la borne négative de batterie et attendre au moins 3 minutes ou le délai supérieur du manuel. Ne pas entreprendre la dépose sans la procédure correspondant au VIN.",
    "titre": "Mettre le SRS en sécurité"
   },
   {
    "detail": "Un technicien formé inspecte le cheminement du faisceau et les connexions selon les instructions Hyundai, à la recherche d’un fil écrasé, d’un connecteur incorrect ou d’une intervention antérieure. Ne pas sonder ni écarter les broches pyrotechniques.",
    "titre": "Rechercher un court-circuit visible"
   },
   {
    "detail": "Isoler les éléments avec l’outil de diagnostic et, uniquement si la procédure constructeur le prévoit, un simulateur SRS homologué. Ce test indique si le défaut vient du faisceau, du câble spiralé ou du module.",
    "titre": "Isoler le circuit en atelier"
   },
   {
    "detail": "Remplacer ou réparer uniquement la partie désignée par les tests : faisceau selon méthode autorisée, câble spiralé ou module d’airbag. Ne pas souder le circuit pyrotechnique, le shunter ou monter une résistance.",
    "titre": "Réparer la cause confirmée"
   },
   {
    "detail": "Remonter tous les éléments selon le manuel, rebrancher la batterie selon la procédure et contrôler le voyant SRS depuis une position sûre, sans personne devant l’airbag au premier cycle de contact.",
    "titre": "Remonter et contrôler"
   }
  ],
  "gravite": "à vérifier rapidement",
  "outils": [
   "K7 avec accès Hyundai au calculateur SRS, ou GDS équivalent",
   "Documentation de réparation SRS correspondant au VIN",
   "Outillage de dépose prévu pour le volant et l’airbag",
   "Simulateur SRS Hyundai homologué, réservé à un technicien formé",
   "Aucun multimètre sur le circuit pyrotechnique"
  ],
  "pieces": [
   "Câble spiralé de volant : environ 80 à 250 €",
   "Module d’airbag conducteur : environ 250 à 800 € ou davantage selon disponibilité",
   "Faisceau ou connecteur SRS : environ 30 à 150 €, selon réparation autorisée",
   "Calculateur SRS : environ 200 à 700 € ou davantage, après diagnostic confirmé"
  ],
  "signification": "Le calculateur SRS détecte une résistance inférieure à la plage admise sur le circuit de l’airbag conducteur, premier étage. Cela peut correspondre à un court-circuit, un câblage incorrect ou un défaut du module. Le code ne permet pas à lui seul de désigner la pièce fautive.",
  "symptomes": [
   "Voyant airbag/SRS allumé",
   "Code actif ou intermittent",
   "Aucun symptôme de conduite particulier",
   "Airbag conducteur potentiellement indisponible ou fonctionnement du SRS compromis"
  ],
  "systeme": "Airbag conducteur, premier étage, et circuit tournant du volant",
  "temps_min": 120,
  "tests": [
   {
    "attendu": "Le K7 confirme B1347 comme défaut actif ou mémorisé dans le calculateur SRS, avec son libellé Hyundai et les éventuels codes associés.",
    "nom": "Lecture du calculateur SRS",
    "outil": "K7 compatible SRS Hyundai ou GDS",
    "procedure": "Lire et enregistrer les défauts sans les effacer. Vérifier que l’outil interroge bien le calculateur SRS et non seulement le calculateur moteur."
   },
   {
    "attendu": "Aucun faisceau visiblement écrasé, réparé de façon improvisée ou détérioré. L’absence de dommage visible ne prouve pas que le circuit est bon.",
    "nom": "Inspection visuelle selon procédure SRS",
    "outil": "Manuel Hyundai et outillage adapté",
    "procedure": "Après débranchement de la borne négative et attente d’au moins 3 minutes ou du délai constructeur, un technicien formé inspecte les éléments accessibles selon le manuel. Ne pas sonder les broches pyrotechniques et ne pas manipuler le connecteur d’airbag sans la procédure."
   },
   {
    "attendu": "Le simulateur homologué et la lecture du calculateur permettent de localiser le défaut selon la procédure constructeur, sans appliquer de valeur générique de résistance.",
    "nom": "Test d’isolement avec simulateur homologué",
    "outil": "Simulateur SRS Hyundai homologué et outil de diagnostic constructeur",
    "procedure": "Test réservé à un technicien SRS : isoler le faisceau et le module aux points prévus pour le VIN, puis connecter le simulateur approuvé. Observer si le statut du défaut change. Ne jamais remplacer le simulateur par une résistance, un cavalier, un multimètre ou une lampe témoin."
   }
  ],
  "titre": "Résistance faible de l’airbag conducteur",
  "validation": [
   "Court-circuit ou composant défectueux localisé et réparé selon la procédure Hyundai",
   "Aucun shunt, résistance ou réparation improvisée sur le circuit pyrotechnique",
   "Voyant SRS effectuant son contrôle normal puis s’éteignant",
   "B1347 absent à la relecture et après un nouvel essai"
  ],
  "video_query": "Hyundai i30 FD B1347 driver airbag low resistance SRS diagnosis"
 },
 "1525F3": {
  "avertissement": "Si le diagnostic impose de déposer le volant ou un élément d’airbag : couper le contact, débrancher la borne négative de la batterie et attendre au moins 10 minutes, ou le délai indiqué par la documentation Renault. Ne jamais mesurer au multimètre un circuit pyrotechnique. Ne pas intervenir sur l’hydraulique des freins pour traiter ce code.",
  "causes": [
   "Information incohérente d’un contacteur de pédale de frein ou d’embrayage, ou contacteur mal réglé.",
   "Tension de batterie faible, batterie vieillissante ou charge instable.",
   "Connecteur, alimentation ou masse défectueux sur un contacteur ou une commande de régulateur/limiteur.",
   "Défaut de la commande au volant ou du commodo, selon l’équipement.",
   "Perturbation de communication entre calculateurs ou défaut logiciel ; calculateur défectueux beaucoup plus rarement."
  ],
  "code": "1525F3",
  "difficulte": 2,
  "effacement": "Avec le K7, enregistrer d’abord les défauts et leurs données figées. Contact mis, moteur arrêté, ouvrir le calculateur d’injection, relire les défauts puis lancer l’effacement. Couper le contact environ 30 secondes, redémarrer et vérifier le fonctionnement des commandes. Effectuer un essai routier prudent dans des conditions où le régulateur/limiteur peut normalement être utilisé, puis relire tous les calculateurs. Les menus du K7 peuvent varier ; ne pas effacer avant d’avoir sauvegardé le rapport.",
  "etapes": [
   {
    "detail": "Confirmer le code, son statut (présent ou mémorisé) et les conditions de son apparition. Faire un balayage des autres calculateurs afin de repérer une sous-tension ou un défaut de communication associé.",
    "titre": "Confirmer le défaut"
   },
   {
    "detail": "Vérifier la batterie et la charge avant de chercher une panne multiplexée. Contrôler les bornes et les masses accessibles ; corriger toute oxydation ou desserrage.",
    "titre": "Contrôler l’alimentation"
   },
   {
    "detail": "Lire les états des contacteurs de frein et d’embrayage dans les paramètres du K7, puis vérifier que les feux stop s’allument et s’éteignent normalement. Examiner les connecteurs et le réglage du contacteur en suivant la documentation du véhicule.",
    "titre": "Contrôler les pédales"
   },
   {
    "detail": "Inspecter les fusibles, connecteurs et faisceaux des commandes de régulateur/limiteur. Réparer un fil ou une connexion uniquement après identification certaine du circuit sur le schéma électrique.",
    "titre": "Vérifier le faisceau"
   },
   {
    "detail": "Ne remplacer un contacteur ou une commande qu’après avoir constaté une information incorrecte ou une alimentation défaillante. Si les états restent incohérents malgré des alimentations correctes, faire contrôler le réseau et les calculateurs avec l’outil adapté.",
    "titre": "Réparer la cause confirmée"
   }
  ],
  "gravite": "à vérifier rapidement",
  "outils": [
   "Outil de diagnostic K7 compatible Renault, avec lecture des paramètres en direct",
   "Multimètre pour la batterie et les circuits ordinaires, selon le schéma électrique",
   "Lampe témoin ou aide d’une deuxième personne pour vérifier les feux stop",
   "Documentation électrique correspondant au moteur et à la version"
  ],
  "pieces": [
   "Aucune pièce à remplacer avant confirmation du diagnostic.",
   "Contacteur de pédale de frein ou d’embrayage : environ 15 à 50 €.",
   "Commande ou commodo de régulateur/limiteur, selon montage : environ 30 à 150 €.",
   "Réparation de connecteur ou de faisceau : coût variable, environ 10 à 80 € de matériel."
  ],
  "signification": "Le calculateur d’injection détecte des informations multiplexées incohérentes concernant le régulateur ou le limiteur de vitesse. Cela ne prouve pas une panne du calculateur : un état de pédale, une alimentation ou une communication entre calculateurs peut suffire à déclencher le défaut.",
  "symptomes": [
   "Régulateur ou limiteur indisponible, ou voyant qui clignote.",
   "Message d’anomalie au tableau de bord.",
   "Défaut intermittent après démarrage ou lors de l’utilisation d’une pédale.",
   "Feux stop qui restent allumés, ne s’allument pas ou réagissent mal si un contacteur est en cause."
  ],
  "systeme": "Gestion moteur et informations multiplexées du régulateur/limiteur",
  "temps_min": 60,
  "tests": [
   {
    "attendu": "Les calculateurs concernés communiquent. Noter les défauts présents dans l’injection, l’ABS/ESP et les autres calculateurs ; une sous-tension ou plusieurs défauts de communication orientent vers l’alimentation ou le réseau.",
    "nom": "Balayage global des calculateurs",
    "outil": "K7",
    "procedure": "Lire les défauts de tous les calculateurs avant effacement et relever leur statut ainsi que les données figées."
   },
   {
    "attendu": "Batterie au repos généralement autour de 12,4 à 12,8 V si elle est chargée ; moteur tournant, souvent environ 13,5 à 14,8 V. La charge pilotée peut faire varier la valeur : comparer à la documentation et rechercher une chute anormale.",
    "nom": "Contrôle batterie et charge",
    "outil": "Multimètre",
    "procedure": "Mesurer la tension aux bornes de la batterie au repos, puis moteur tournant, sans débrancher la batterie moteur en marche."
   },
   {
    "attendu": "Les états de pédales changent de façon nette et logique au relâchement et à l’appui ; les feux stop suivent la pédale. Les états des commandes de régulateur/limiteur doivent réagir aux commandes, sans incohérence persistante.",
    "nom": "États des contacteurs et commandes",
    "outil": "K7 et contrôle visuel des feux stop",
    "procedure": "Afficher les paramètres de pédale de frein, d’embrayage et de commande du régulateur/limiteur. Actionner chaque commande séparément et comparer les états affichés au comportement réel."
   }
  ],
  "titre": "Informations incohérentes du régulateur/limiteur",
  "validation": [
   "Les feux stop fonctionnent correctement et les états des pédales sont cohérents dans le K7.",
   "Le régulateur et le limiteur répondent normalement si le véhicule en est équipé.",
   "Le code ne revient pas après redémarrage, essai routier prudent et nouvelle lecture de tous les calculateurs."
  ],
  "video_query": "Renault Mégane 3 Scénic 3 défaut 1525F3 régulateur limiteur contacteur frein diagnostic"
 },
 "038096": {
  "avertissement": "Le boîtier et les bougies peuvent être très chauds après fonctionnement. Couper le contact et laisser refroidir avant intervention ; débrancher la batterie avant de déconnecter le boîtier si la procédure du véhicule l’exige. Ne jamais alimenter directement une bougie de préchauffage moderne en 12 V : elle peut être conçue pour une tension plus faible et être détruite.",
  "causes": [
   "Alimentation ou masse du boîtier de préchauffage absente, faible ou intermittente.",
   "Fusible ou liaison fusible du boîtier coupé ou présentant une mauvaise connexion.",
   "Connecteur du boîtier oxydé, mal verrouillé ou faisceau endommagé.",
   "Boîtier de préchauffage défaillant ou ne répondant plus au diagnostic.",
   "Une ou plusieurs bougies défectueuses ou un faisceau de bougies endommagé ; cela peut accompagner le défaut sans être la cause de la perte de communication.",
   "Défaut de communication ou du calculateur d’injection, à envisager seulement après les contrôles d’alimentation et de câblage."
  ],
  "code": "038096",
  "difficulte": 3,
  "effacement": "Avec le K7, sauvegarder le rapport puis relire les défauts du calculateur d’injection et du boîtier de préchauffage si celui-ci est accessible. Effacer les défauts, couper le contact environ 30 secondes, puis effectuer un démarrage à froid si possible. Relire après ce cycle et après un nouveau démarrage. Si le défaut est présent immédiatement, poursuivre le diagnostic : l’effacement seul ne rétablit pas la communication.",
  "etapes": [
   {
    "detail": "Vérifier le type de moteur et confirmer que le véhicule est équipé d’un boîtier de préchauffage correspondant à ce diagnostic. Noter si le défaut est présent ou mémorisé et s’il apparaît surtout à froid.",
    "titre": "Confirmer l’équipement et le défaut"
   },
   {
    "detail": "Contact coupé et moteur refroidi, contrôler les fusibles et la liaison fusible indiqués par la documentation. Une inspection visuelle seule ne suffit pas toujours : vérifier l’alimentation selon le schéma.",
    "titre": "Contrôler les fusibles"
   },
   {
    "detail": "Examiner le connecteur du boîtier, les broches, le verrouillage et le faisceau exposé à la chaleur. Débrancher uniquement selon la procédure du véhicule et rechercher corrosion, broche repoussée ou fil abîmé.",
    "titre": "Inspecter le connecteur"
   },
   {
    "detail": "Mesurer l’alimentation et la masse du boîtier aux points prescrits sur le schéma, avec le contact ou la commande appropriée. Ne pas sonder au hasard les sorties de forte intensité.",
    "titre": "Vérifier alimentation et masse"
   },
   {
    "detail": "Si les alimentations et le câblage sont corrects mais que le boîtier ne communique toujours pas, confirmer sa défaillance avant remplacement. Contrôler ensuite les bougies débranchées, selon la méthode et les valeurs de la revue technique.",
    "titre": "Confirmer le boîtier et les bougies"
   },
   {
    "detail": "Monter un boîtier ou une bougie uniquement de type adapté au moteur. Rebrancher les connecteurs, vérifier leur verrouillage, puis effacer les défauts et refaire un démarrage à froid.",
    "titre": "Remplacer seulement la pièce confirmée"
   }
  ],
  "gravite": "à vérifier rapidement",
  "outils": [
   "Outil de diagnostic K7 compatible avec le calculateur d’injection",
   "Multimètre",
   "Schéma électrique et documentation correspondant au moteur",
   "Outils à main isolés et lampe d’inspection"
  ],
  "pieces": [
   "Aucune pièce à remplacer avant contrôle des alimentations et du faisceau.",
   "Boîtier de préchauffage : environ 60 à 180 € en adaptable, davantage en pièce d’origine.",
   "Bougie de préchauffage : environ 15 à 45 € l’unité selon moteur et technologie.",
   "Fusible, connecteur ou réparation de faisceau : environ 5 à 80 € de matériel."
  ],
  "signification": "Le calculateur signale une anomalie de liaison de diagnostic avec le boîtier de préchauffage. Ce défaut concerne d’abord la communication avec le boîtier ; il ne signifie pas à lui seul que toutes les bougies sont hors service. Le détail dépend du moteur et de la définition du code dans le calculateur monté.",
  "symptomes": [
   "Démarrage difficile ou plus long par temps froid.",
   "Voyant de préchauffage ou témoin moteur allumé.",
   "Fonctionnement parfois normal lorsque le moteur est chaud.",
   "Démarrage sans symptôme apparent si le défaut est intermittent ou mémorisé."
  ],
  "systeme": "Préchauffage diesel et communication avec le boîtier de préchauffage",
  "temps_min": 90,
  "tests": [
   {
    "attendu": "Le boîtier doit être identifié et répondre si le K7 permet son interrogation. S’il ne répond pas, poursuivre par le contrôle de son alimentation, de sa masse et de son câblage avant de le condamner.",
    "nom": "Communication avec le boîtier",
    "outil": "K7",
    "procedure": "Interroger le calculateur d’injection puis rechercher un calculateur ou une fonction de préchauffage accessible. Relever les défauts et les états de commande, sans les effacer avant sauvegarde."
   },
   {
    "attendu": "Les alimentations doivent correspondre au schéma électrique dans les conditions indiquées ; la masse doit être stable. Une chute de tension de masse inférieure à environ 0,2 V sous charge est généralement un bon repère, à confirmer selon la procédure Renault.",
    "nom": "Alimentation et masse du boîtier",
    "outil": "Multimètre et schéma électrique",
    "procedure": "Mesurer aux broches prescrites avec le connecteur raccordé si la procédure le permet. Ne pas court-circuiter les sorties de puissance et ne pas supposer la fonction d’une broche."
   },
   {
    "attendu": "Les bougies ne doivent pas être en circuit ouvert ni présenter une valeur très différente des autres. Leur résistance est très faible et dépend du type : utiliser la valeur de la documentation et compenser la résistance des cordons du multimètre.",
    "nom": "Contrôle comparatif des bougies",
    "outil": "Multimètre et documentation moteur",
    "procedure": "Moteur froid et contact coupé, isoler les bougies du faisceau puis mesurer selon la procédure constructeur. Ne jamais appliquer directement 12 V."
   }
  ],
  "titre": "Liaison de diagnostic du boîtier de préchauffage",
  "validation": [
   "Le K7 communique avec le boîtier, ou la cause de l’absence de communication a été réparée.",
   "Les alimentations, masses et connecteurs sont conformes aux contrôles prévus pour ce moteur.",
   "Le démarrage à froid est normal et le code ne réapparaît pas après effacement et relecture."
  ],
  "video_query": "Renault Mégane 3 Scénic 3 défaut 038096 boîtier préchauffage diagnostic alimentation bougies"
 },
 "11301C": {
  "avertissement": "La sonde et l’échappement peuvent provoquer de graves brûlures : travailler moteur froid. Ne pas sonder au multimètre les fils de signal d’une sonde proportionnelle de richesse sans procédure ni brochage confirmés ; une mesure inadaptée peut endommager la sonde ou le calculateur. Vérifier le type de moteur et l’emplacement exact de la sonde avant d’acheter une pièce.",
  "causes": [
   "Sonde proportionnelle de richesse défaillante ou vieillissante.",
   "Faisceau de sonde abîmé par la chaleur, frotté ou en court-circuit ; connecteur oxydé ou mal verrouillé.",
   "Alimentation, masse ou circuit de chauffage de la sonde défectueux.",
   "Fuite d’échappement en amont de la sonde, ou problème de mélange affectant la mesure.",
   "Défaut plus rare de commande ou d’entrée du calculateur."
  ],
  "code": "11301C",
  "difficulte": 3,
  "effacement": "Sauvegarder les défauts et données figées avec le K7. Après réparation, sélectionner le calculateur d’injection, effacer les défauts, couper le contact environ 30 secondes et redémarrer. Amener le moteur à sa température de fonctionnement sans sollicitation excessive, effectuer un essai routier prudent puis relire les paramètres et les défauts. La stratégie de contrôle dépend du moteur et du type de sonde ; ne pas conclure sur une seule valeur de tension générique.",
  "etapes": [
   {
    "detail": "Confirmer le code, le statut et la sonde concernée dans les paramètres du K7. Identifier le moteur, le type de carburant et la position de la sonde avant tout démontage.",
    "titre": "Identifier la sonde concernée"
   },
   {
    "detail": "Moteur froid, suivre le faisceau depuis la sonde et rechercher isolant fondu, frottement, broche oxydée ou connecteur mal verrouillé. Réparer le faisceau avec des matériaux adaptés à la chaleur de l’échappement.",
    "titre": "Inspecter sonde et faisceau"
   },
   {
    "detail": "Vérifier s’il existe une fuite d’échappement en amont de la sonde et rechercher les défauts moteur associés qui pourraient fausser la richesse. Ne pas remplacer la sonde pour masquer une fuite ou un problème de mélange.",
    "titre": "Écarter une fuite ou un défaut associé"
   },
   {
    "detail": "Contrôler l’alimentation et le chauffage de la sonde uniquement aux points et dans les conditions prescrits par le schéma électrique. Pour le signal de la sonde proportionnelle, s’appuyer sur les données du K7 ou sur un oscilloscope et la procédure correspondant au moteur.",
    "titre": "Tester les circuits correctement"
   },
   {
    "detail": "Si le faisceau, les alimentations et l’échappement sont corrects mais que la mesure reste hors plage, remplacer la sonde confirmée par la bonne version. Éviter de contaminer l’élément sensible et respecter la procédure de pose de la revue technique.",
    "titre": "Remplacer la sonde si elle est confirmée"
   }
  ],
  "gravite": "à vérifier rapidement",
  "outils": [
   "Outil de diagnostic K7 capable d’afficher les paramètres moteur",
   "Multimètre, uniquement pour les circuits et broches identifiés par le schéma",
   "Oscilloscope automobile si disponible, avec méthode adaptée à la sonde",
   "Documentation moteur et schéma électrique",
   "Outils de démontage de sonde adaptés, moteur froid"
  ],
  "pieces": [
   "Sonde proportionnelle de richesse : environ 100 à 300 € en adaptable ; une pièce d’origine peut coûter davantage.",
   "Connecteur ou réparation de faisceau résistante à la chaleur : environ 10 à 80 € de matériel.",
   "Joint ou élément de réparation d’échappement si une fuite est confirmée : prix très variable selon l’emplacement."
  ],
  "signification": "Le calculateur détecte une tension ou une information hors de la plage attendue sur le circuit de la sonde proportionnelle de richesse. Le libellé ne permet pas, à lui seul, de distinguer une sonde défectueuse d’un défaut de câblage, d’alimentation, de chauffage ou d’un problème moteur. Les valeurs de signal dépendent du type de sonde et du moteur.",
  "symptomes": [
   "Témoin moteur allumé.",
   "Consommation ou émissions en hausse, ou moteur moins souple.",
   "Ralenti irrégulier ou puissance réduite, selon le défaut associé.",
   "Aucun symptôme perceptible si le défaut est intermittent."
  ],
  "systeme": "Gestion moteur et mesure de richesse par sonde proportionnelle",
  "temps_min": 120,
  "tests": [
   {
    "attendu": "Le K7 identifie la sonde concernée et affiche une mesure plausible et évolutive lorsque les conditions de fonctionnement sont réunies. Sur un moteur essence chaud en boucle fermée, la richesse calculée est généralement proche de λ = 1 ; cette indication ne remplace pas la plage spécifique du constructeur.",
    "nom": "Lecture des paramètres de sonde",
    "outil": "K7",
    "procedure": "Lire les données figées, puis observer le paramètre de richesse ou de sonde moteur chaud. Comparer à la documentation du moteur et rechercher une valeur bloquée, absente ou incohérente avec les autres paramètres."
   },
   {
    "attendu": "L’alimentation et la masse doivent correspondre au schéma et aux conditions de commande. Ne pas appliquer de valeur universelle au signal d’une sonde proportionnelle ; une mesure de signal incorrecte peut conduire à un faux diagnostic.",
    "nom": "Contrôle du chauffage et du câblage",
    "outil": "Multimètre et schéma électrique",
    "procedure": "Connecteur et broches identifiés, contrôler l’alimentation du chauffage et la continuité des circuits selon la procédure. Ne pas percer l’isolant ni sonder les fils de signal au hasard."
   },
   {
    "attendu": "Aucune fuite audible, visible ou détectée en amont de la sonde ; le faisceau ne doit pas toucher l’échappement. Si la mesure du K7 est incohérente malgré un circuit correct, un contrôle au scope ou un test guidé constructeur est indiqué.",
    "nom": "Recherche de fuite d’échappement",
    "outil": "Inspection visuelle, détecteur de fuite ou fumigène adapté",
    "procedure": "Sur échappement froid, inspecter les raccords en amont de la sonde. Utiliser un test de fuite à basse pression adapté si nécessaire et ne jamais obturer l’échappement moteur tournant."
   }
  ],
  "titre": "Circuit de sonde proportionnelle de richesse hors tolérance",
  "validation": [
   "Le faisceau, les alimentations et l’absence de fuite en amont de la sonde ont été vérifiés.",
   "Les paramètres de sonde affichés par le K7 sont plausibles et réagissent normalement dans les conditions de contrôle prévues.",
   "Le code ne revient pas après moteur chaud, essai routier prudent et nouvelle lecture."
  ],
  "video_query": "Renault Mégane 3 Scénic 3 sonde proportionnelle de richesse diagnostic circuit lambda"
 },
 "5A8431": {
  "avertissement": "Ce défaut concerne le contrôle de pression des pneus, pas le capteur de vitesse de roue ABS. Contrôler la pression avec un manomètre et la valeur indiquée sur l’étiquette du véhicule avant de rouler. Le capteur TPMS est fixé à la valve à l’intérieur de la roue : son démontage exige de démonter le pneu sans endommager le capteur.",
  "causes": [
   "Pile interne du capteur TPMS épuisée, surtout si les capteurs sont anciens.",
   "Capteur ou valve endommagé lors d’un changement ou d’une réparation de pneu.",
   "Capteur non appairé, mal programmé ou position de roue mal enregistrée.",
   "Mauvais réveil ou défaut ponctuel de réception du signal.",
   "Défaut du récepteur ou de son antenne si plusieurs capteurs ne sont plus reçus."
  ],
  "code": "5A8431",
  "difficulte": 3,
  "effacement": "Avec le K7, sélectionner le calculateur TPMS ou le calculateur Renault qui porte le défaut, puis enregistrer le relevé. Après remise en état et, si nécessaire, apprentissage de l’identifiant du capteur arrière droit, effacer le défaut. Couper le contact 30 secondes, remettre le contact et suivre la procédure de réveil ou d’apprentissage indiquée par l’outil et le manuel. Si le système nécessite un roulage pour recevoir les capteurs, rouler prudemment selon les consignes du véhicule, puis relire le calculateur. Un défaut d’absence de signal peut revenir tant que le capteur n’a pas émis.",
  "etapes": [
   {
    "detail": "Mesurer la pression des quatre pneus à froid et la régler selon l’étiquette du véhicule. Ne pas se fier uniquement à l’affichage TPMS.",
    "titre": "Vérifier la pression"
   },
   {
    "detail": "Lire avec le K7 les identifiants, pressions et états de réception des capteurs. Confirmer que l’identifiant concerné correspond bien à la roue arrière droite, car une permutation de roues peut fausser la position attribuée.",
    "titre": "Confirmer la roue concernée"
   },
   {
    "detail": "Approcher un outil d’activation TPMS de la valve arrière droite et comparer le résultat avec celui d’une roue dont le capteur fonctionne.",
    "titre": "Réveiller le capteur"
   },
   {
    "detail": "Si le capteur ne répond pas, faire démonter le pneu par un atelier équipé et vérifier l’état de la valve et du capteur. Remplacer le capteur seulement si son absence de réponse est confirmée.",
    "titre": "Contrôler la valve et le capteur"
   },
   {
    "detail": "Programmer ou cloner l’identifiant compatible avec le véhicule, puis enregistrer la position de roue si le système l’exige. Vérifier les références selon le VIN.",
    "titre": "Programmer le capteur"
   },
   {
    "detail": "Effacer le défaut, effectuer la procédure de réveil ou le roulage demandé, puis relire tous les capteurs.",
    "titre": "Valider la réception"
   }
  ],
  "gravite": "À vérifier rapidement : contrôler manuellement la pression avant de rouler. Arrêter le véhicule si un pneu est sous-gonflé, endommagé ou perd rapidement de la pression.",
  "outils": [
   "K7 compatible Renault avec accès au système TPMS",
   "Manomètre de pression pour pneus",
   "Outil d’activation TPMS compatible",
   "Démonte-pneu adapté, généralement à utiliser en atelier"
  ],
  "pieces": [
   "Capteur TPMS programmable compatible : environ 25 à 70 € en adaptable ; environ 60 à 120 € pour une pièce d’origine ou équivalente, selon le modèle.",
   "Kit valve/joint : environ 5 à 15 €.",
   "Démontage, programmation et remontage : souvent environ 15 à 40 € par roue, hors frais variables."
  ],
  "signification": "Le système TPMS ne reçoit pas le signal attribué à la roue arrière droite, selon le libellé fourni. Le code seul ne prouve pas que le capteur est mort : il faut vérifier son émission et son identifiant.",
  "symptomes": [
   "Témoin de pression des pneus ou message TPMS au tableau de bord.",
   "Pression de la roue arrière droite absente ou non actualisée à l’écran.",
   "Alerte qui persiste après gonflage ou après permutation des roues."
  ],
  "systeme": "Habitacle / surveillance directe de pression des pneus (TPMS), roue arrière droite",
  "temps_min": 60,
  "tests": [
   {
    "attendu": "Le K7 reçoit un identifiant et une pression pour la roue arrière droite ; la valeur se met à jour après réveil du capteur. La pression réelle doit aussi être conforme à l’étiquette du véhicule.",
    "nom": "Lecture des données TPMS",
    "outil": "K7 compatible Renault et manomètre",
    "procedure": "Lire les données des quatre roues, puis mesurer manuellement la pression du pneu arrière droit à froid."
   },
   {
    "attendu": "L’outil détecte un identifiant et une émission pour le capteur testé. Comparer avec une roue connue comme fonctionnelle.",
    "nom": "Activation du capteur",
    "outil": "Outil d’activation TPMS",
    "procedure": "Placer l’outil contre la valve arrière droite selon sa notice et lancer l’activation ; répéter sur une autre roue pour vérifier l’outil."
   },
   {
    "attendu": "L’identifiant détecté correspond à celui enregistré pour la roue arrière droite, ou la procédure d’apprentissage permet de l’associer à cette position.",
    "nom": "Vérification de l’identifiant et de la position",
    "outil": "K7 ou outil TPMS de programmation",
    "procedure": "Comparer les identifiants lus aux positions enregistrées et vérifier si les roues ont été permutées récemment."
   }
  ],
  "titre": "Absence de signal TPMS arrière droit",
  "validation": [
   "La pression arrière droite est correcte au manomètre.",
   "Le K7 reçoit l’identifiant et une pression cohérente pour l’arrière droit.",
   "Le voyant ou message TPMS s’éteint après la procédure prévue.",
   "Le défaut ne revient pas comme présent après réveil des capteurs et relecture."
  ],
  "video_query": "Renault Mégane 3 Scénic 3 remplacement capteur TPMS valve roue programmation"
 },
 "5A8331": {
  "avertissement": "Ce défaut concerne le contrôle de pression des pneus, pas le capteur de vitesse de roue ABS. Contrôler la pression avec un manomètre et la valeur indiquée sur l’étiquette du véhicule avant de rouler. Le capteur TPMS est fixé à la valve à l’intérieur de la roue : son démontage exige de démonter le pneu sans endommager le capteur.",
  "causes": [
   "Pile interne du capteur TPMS épuisée, surtout si les capteurs sont anciens.",
   "Capteur ou valve endommagé lors d’un changement ou d’une réparation de pneu.",
   "Capteur non appairé, mal programmé ou position de roue mal enregistrée.",
   "Mauvais réveil ou défaut ponctuel de réception du signal.",
   "Défaut du récepteur ou de son antenne si plusieurs capteurs ne sont plus reçus."
  ],
  "code": "5A8331",
  "difficulte": 3,
  "effacement": "Avec le K7, sélectionner le calculateur TPMS ou le calculateur Renault qui porte le défaut, puis enregistrer le relevé. Après remise en état et, si nécessaire, apprentissage de l’identifiant du capteur avant droit, effacer le défaut. Couper le contact 30 secondes, remettre le contact et suivre la procédure de réveil ou d’apprentissage indiquée par l’outil et le manuel. Si le système nécessite un roulage pour recevoir les capteurs, rouler prudemment selon les consignes du véhicule, puis relire le calculateur. Un défaut d’absence de signal peut revenir tant que le capteur n’a pas émis.",
  "etapes": [
   {
    "detail": "Mesurer la pression des quatre pneus à froid et la régler selon l’étiquette du véhicule. Ne pas se fier uniquement à l’affichage TPMS.",
    "titre": "Vérifier la pression"
   },
   {
    "detail": "Lire avec le K7 les identifiants, pressions et états de réception des capteurs. Confirmer que l’identifiant concerné correspond bien à la roue avant droite, car une permutation de roues peut fausser la position attribuée.",
    "titre": "Confirmer la roue concernée"
   },
   {
    "detail": "Approcher un outil d’activation TPMS de la valve avant droite et comparer le résultat avec celui d’une roue dont le capteur fonctionne.",
    "titre": "Réveiller le capteur"
   },
   {
    "detail": "Si le capteur ne répond pas, faire démonter le pneu par un atelier équipé et vérifier l’état de la valve et du capteur. Remplacer le capteur seulement si son absence de réponse est confirmée.",
    "titre": "Contrôler la valve et le capteur"
   },
   {
    "detail": "Programmer ou cloner l’identifiant compatible avec le véhicule, puis enregistrer la position de roue si le système l’exige. Vérifier les références selon le VIN.",
    "titre": "Programmer le capteur"
   },
   {
    "detail": "Effacer le défaut, effectuer la procédure de réveil ou le roulage demandé, puis relire tous les capteurs.",
    "titre": "Valider la réception"
   }
  ],
  "gravite": "À vérifier rapidement : contrôler manuellement la pression avant de rouler. Arrêter le véhicule si un pneu est sous-gonflé, endommagé ou perd rapidement de la pression.",
  "outils": [
   "K7 compatible Renault avec accès au système TPMS",
   "Manomètre de pression pour pneus",
   "Outil d’activation TPMS compatible",
   "Démonte-pneu adapté, généralement à utiliser en atelier"
  ],
  "pieces": [
   "Capteur TPMS programmable compatible : environ 25 à 70 € en adaptable ; environ 60 à 120 € pour une pièce d’origine ou équivalente, selon le modèle.",
   "Kit valve/joint : environ 5 à 15 €.",
   "Démontage, programmation et remontage : souvent environ 15 à 40 € par roue, hors frais variables."
  ],
  "signification": "Le système TPMS ne reçoit pas le signal attribué à la roue avant droite, selon le libellé fourni. Le code seul ne prouve pas que le capteur est mort : il faut vérifier son émission et son identifiant.",
  "symptomes": [
   "Témoin de pression des pneus ou message TPMS au tableau de bord.",
   "Pression de la roue avant droite absente ou non actualisée à l’écran.",
   "Alerte qui persiste après gonflage ou après permutation des roues."
  ],
  "systeme": "Habitacle / surveillance directe de pression des pneus (TPMS), roue avant droite",
  "temps_min": 60,
  "tests": [
   {
    "attendu": "Le K7 reçoit un identifiant et une pression pour la roue avant droite ; la valeur se met à jour après réveil du capteur. La pression réelle doit aussi être conforme à l’étiquette du véhicule.",
    "nom": "Lecture des données TPMS",
    "outil": "K7 compatible Renault et manomètre",
    "procedure": "Lire les données des quatre roues, puis mesurer manuellement la pression du pneu avant droit à froid."
   },
   {
    "attendu": "L’outil détecte un identifiant et une émission pour le capteur testé. Comparer avec une roue connue comme fonctionnelle.",
    "nom": "Activation du capteur",
    "outil": "Outil d’activation TPMS",
    "procedure": "Placer l’outil contre la valve avant droite selon sa notice et lancer l’activation ; répéter sur une autre roue pour vérifier l’outil."
   },
   {
    "attendu": "L’identifiant détecté correspond à celui enregistré pour la roue avant droite, ou la procédure d’apprentissage permet de l’associer à cette position.",
    "nom": "Vérification de l’identifiant et de la position",
    "outil": "K7 ou outil TPMS de programmation",
    "procedure": "Comparer les identifiants lus aux positions enregistrées et vérifier si les roues ont été permutées récemment."
   }
  ],
  "titre": "Absence de signal TPMS avant droit",
  "validation": [
   "La pression avant droite est correcte au manomètre.",
   "Le K7 reçoit l’identifiant et une pression cohérente pour l’avant droit.",
   "Le voyant ou message TPMS s’éteint après la procédure prévue.",
   "Le défaut ne revient pas comme présent après réveil des capteurs et relecture."
  ],
  "video_query": "Renault Mégane 3 Scénic 3 remplacement capteur TPMS valve roue programmation"
 },
 "95B002": {
  "avertissement": "Le libellé fourni ne permet pas à lui seul de savoir s’il s’agit du verrouillage de sécurité enfant, d’une commande située dans la boîte à gants ou de l’interrupteur de neutralisation de l’airbag passager. Confirmer le calculateur et le libellé Renault complet avant démontage. Si le défaut concerne l’airbag : couper le contact, débrancher la borne négative de la batterie et attendre au moins 10 minutes, ou le délai de la revue technique. Ne jamais utiliser un multimètre sur un circuit pyrotechnique, ni sonder un connecteur jaune d’airbag. En cas de voyant airbag allumé, faire contrôler le véhicule rapidement et ne pas transporter un enfant à l’avant tant que l’état du système n’est pas établi.",
  "causes": [
   "Connecteur de commande ou de faisceau desserré, mauvais contact ou oxydation.",
   "Interrupteur de sécurité enfant ou commande de neutralisation située dans la boîte à gants défectueux, selon le circuit réellement signalé.",
   "Faisceau pincé ou endommagé autour de la boîte à gants ou de la commande.",
   "Tension batterie faible ou défaut mémorisé après une intervention électrique.",
   "Défaut du calculateur ou mauvaise interprétation du code par l’outil de diagnostic."
  ],
  "code": "95B002",
  "difficulte": 3,
  "effacement": "Avec le K7, enregistrer le calculateur concerné et le libellé complet du défaut avant toute intervention. Après contrôle ou réparation, effacer le code dans ce même calculateur, couper le contact 30 secondes, puis remettre le contact. Vérifier le fonctionnement de la commande concernée et des témoins associés. Relire le calculateur après le cycle : le défaut ne doit pas revenir comme présent. Si le K7 ne donne pas le calculateur ou le libellé précis, confirmer avec Renault CLIP avant de poursuivre.",
  "etapes": [
   {
    "detail": "Lire le code avec son libellé complet et identifier le calculateur qui le porte. Ne pas conclure qu’il s’agit d’un airbag ou d’un verrouillage enfant sur la seule base du numéro.",
    "titre": "Identifier le circuit exact"
   },
   {
    "detail": "Contrôler le fonctionnement de la sécurité enfant des portes arrière et, si le véhicule en est équipé, de la commande située dans la boîte à gants et de ses témoins. Comparer le résultat au manuel du véhicule.",
    "titre": "Vérifier la commande"
   },
   {
    "detail": "Inspecter visuellement les éléments accessibles et rechercher un connecteur débranché, un fil pincé ou une trace d’humidité. Ne pas tirer sur un faisceau d’airbag et ne pas sonder ses connecteurs.",
    "titre": "Faire un contrôle visuel"
   },
   {
    "detail": "Si un démontage près d’un élément d’airbag est nécessaire, appliquer la procédure de batterie et d’attente indiquée dans l’avertissement. En cas de doute sur le circuit, confier cette vérification à un professionnel équipé.",
    "titre": "Sécuriser avant démontage"
   },
   {
    "detail": "Réparer ou remplacer uniquement la commande ou le faisceau confirmé défectueux, avec une pièce adaptée au VIN. Ne pas remplacer un calculateur sans diagnostic complémentaire.",
    "titre": "Réparer le circuit confirmé"
   },
   {
    "detail": "Effacer le défaut avec le K7, vérifier la fonction et les témoins, puis relire le calculateur après un cycle de contact.",
    "titre": "Contrôler après réparation"
   }
  ],
  "gravite": "À vérifier rapidement. Si le voyant airbag est allumé ou si l’état de l’airbag passager est incertain, la protection peut être réduite ou la neutralisation mal maîtrisée ; faire diagnostiquer sans délai.",
  "outils": [
   "K7 compatible Renault ou Renault CLIP avec accès aux calculateurs habitacle et airbag",
   "Manuel du véhicule et revue technique correspondant au VIN",
   "Éclairage et outils de garniture adaptés, uniquement après identification du circuit"
  ],
  "pieces": [
   "Interrupteur ou commande de sécurité, selon le circuit confirmé : environ 20 à 100 €.",
   "Connecteur ou faisceau : réparation très variable, environ 20 à 150 € de pièces et fournitures, hors main-d’œuvre.",
   "Ne pas acheter de calculateur airbag ou de module de sécurité enfant sans diagnostic confirmé."
  ],
  "signification": "Le code 95B002 indique un défaut de circuit lié, d’après le libellé fourni, à une commande de sécurité enfant ou à un circuit situé dans la boîte à gants. Le calculateur concerné et le libellé Renault complet sont indispensables pour distinguer un verrouillage enfant d’une commande liée à l’airbag passager.",
  "symptomes": [
   "Voyant ou message de défaut habitacle ou airbag.",
   "Verrouillage de sécurité enfant qui ne s’active pas ou dont l’indication est incohérente.",
   "Témoin de neutralisation de l’airbag passager qui ne correspond pas à la position de la commande, si ce circuit est concerné.",
   "Défaut présent ou intermittent après intervention dans la boîte à gants ou sur le faisceau."
  ],
  "systeme": "Habitacle – UCH ou commande de sécurité enfant / circuit de boîte à gants ; fonction exacte à confirmer avec le calculateur et le libellé Renault",
  "temps_min": 45,
  "tests": [
   {
    "attendu": "Le K7 indique le calculateur concerné et un libellé détaillé cohérent avec le circuit de commande ; les défauts associés sont également relevés.",
    "nom": "Identification du défaut",
    "outil": "K7 compatible Renault ou CLIP",
    "procedure": "Effectuer un balayage des calculateurs, ouvrir le défaut 95B002 et noter son statut, son libellé complet et les éventuels défauts associés."
   },
   {
    "attendu": "L’état lu dans les données du calculateur change lorsque la commande est actionnée, si cette donnée est disponible ; les témoins et la fonction réagissent conformément au manuel.",
    "nom": "Contrôle de la commande",
    "outil": "K7 ou CLIP et observation des témoins",
    "procedure": "Afficher les états de commande disponibles, actionner le verrouillage enfant ou la commande concernée selon le manuel, puis comparer l’état affiché et le fonctionnement réel."
   },
   {
    "attendu": "Aucun connecteur manifestement débranché, fil pincé, humidité ou dommage visible sur les éléments accessibles.",
    "nom": "Inspection visuelle du faisceau",
    "outil": "Lampe et outils de garniture adaptés",
    "procedure": "Après identification du circuit, inspecter visuellement la zone concernée. Si elle touche un élément d’airbag, respecter la procédure batterie et délai d’attente et ne pas sonder le circuit."
   }
  ],
  "titre": "Défaut de circuit sécurité enfant / boîte à gants",
  "validation": [
   "Le circuit exact est identifié et la commande fonctionne comme décrit dans le manuel du véhicule.",
   "Les témoins liés à la fonction affichent un état cohérent.",
   "Le voyant airbag reste éteint si le circuit concernait le système d’airbag.",
   "Le code ne revient pas comme présent après effacement, cycle de contact et relecture."
  ],
  "video_query": "Renault Mégane 3 Scénic 3 défaut 95B002 sécurité enfant boîte à gants diagnostic"
 },
 "516D88": {
  "avertissement": "Avant toute intervention sur le freinage ou ses connecteurs, relevez d’abord les défauts, immobilisez le véhicule et calez les roues. Pour une intervention électrique, coupez le contact, débranchez la borne négative de la batterie selon la procédure et attendez le délai indiqué dans la revue technique. Ne mesurez jamais au multimètre un circuit pyrotechnique d’airbag ou de prétensionneur. Ne déposez jamais le moteur de frein de parking sans consigne explicite de la procédure constructeur.",
  "causes": [
   "Cause commune la plus probable avec les autres codes : batterie déchargée ou faible, cosse desserrée/oxydée, ou mauvaise masse.",
   "Alimentation ou masse intermittente du calculateur de frein de parking ou du calculateur ABS.",
   "Connecteur ou faisceau multiplexé/CAN mal connecté, oxydé ou endommagé.",
   "Calculateur ABS hors tension ou ne communiquant plus.",
   "Défaut interne d’un calculateur, à envisager seulement après vérification des alimentations, masses et du réseau."
  ],
  "code": "516D88",
  "difficulte": 2,
  "effacement": "Avec le K7, sauvegardez d’abord le rapport, puis effacez les défauts dans les calculateurs de frein de parking, ABS et tableau de bord. Coupez puis remettez le contact selon les consignes de l’outil. Relisez tous les calculateurs : un défaut qui reste présent ou revient immédiatement est encore actif. Si le calculateur ABS ne communique pas, réparez d’abord sa cause d’absence de communication.",
  "etapes": [
   {
    "detail": "Notez les défauts présents, mémorisés et les données disponibles avant tout effacement. Vérifiez si le K7 communique avec le frein de parking, l’ABS et le tableau de bord.",
    "titre": "Sauvegarder le diagnostic"
   },
   {
    "detail": "Contrôlez l’état et le serrage des cosses. Faites tester la batterie; une charge ou un remplacement ne doit être décidé qu’après contrôle.",
    "titre": "Contrôler la batterie"
   },
   {
    "detail": "À l’aide du schéma électrique correspondant au véhicule, vérifiez les fusibles, alimentations et masses des calculateurs ABS et frein de parking. Ne sondez pas des broches au hasard.",
    "titre": "Vérifier alimentations et masses"
   },
   {
    "detail": "Contact coupé, inspectez les connecteurs accessibles et le faisceau à la recherche d’oxydation, d’humidité, de broche reculée ou de fil abîmé. Ne forcez pas les connecteurs.",
    "titre": "Inspecter les connecteurs"
   },
   {
    "detail": "Réparez uniquement la cause constatée, puis effacez et relisez les défauts dans tous les calculateurs. Si le code revient, poursuivre le diagnostic du réseau avec le schéma constructeur.",
    "titre": "Réparer et confirmer"
   }
  ],
  "gravite": "À vérifier rapidement. Arrêt immédiat si le frein de parking ne retient pas le véhicule ou si un voyant rouge de freinage s’allume.",
  "outils": [
   "K7 capable de lire séparément le frein de parking, l’ABS et le tableau de bord",
   "Multimètre pour la batterie et les alimentations non pyrotechniques",
   "Testeur de batterie",
   "Schéma électrique correspondant au VIN",
   "Éclairage et outils à main isolés"
  ],
  "pieces": [
   "Batterie 12 V, si le test la déclare faible : environ 100 à 250 €",
   "Cosses ou câble de masse : environ 10 à 60 €",
   "Fusible : environ 2 à 15 €",
   "Réparation de connecteur ou faisceau : environ 10 à 100 € de pièces, hors main-d’œuvre",
   "Calculateur ABS ou frein de parking : plusieurs centaines d’euros, à ne remplacer qu’après diagnostic et vérification de la programmation"
  ],
  "signification": "Le calculateur de frein de parking signale une anomalie de communication multiplexée. Le libellé exact associé à 516D88 peut dépendre du calculateur et de la version du K7 : ce code seul ne prouve pas qu’un calculateur est défectueux. Avec les autres codes cités, recherchez d’abord une cause commune d’alimentation, de masse ou de communication, notamment un calculateur ABS hors tension.",
  "symptomes": [
   "Voyant ou message de frein de parking au tableau de bord",
   "Frein de parking électrique indisponible ou fonctionnement intermittent",
   "Plusieurs défauts de communication enregistrés simultanément",
   "Défaut apparu après une batterie faible, un démarrage difficile ou une intervention électrique"
  ],
  "systeme": "Frein de parking électrique et réseau multiplexé",
  "temps_min": 45,
  "tests": [
   {
    "attendu": "Le K7 communique avec les calculateurs de frein de parking, ABS et tableau de bord. Notez quels modules sont absents et si le défaut est présent ou mémorisé.",
    "nom": "Lecture globale des calculateurs",
    "outil": "K7",
    "procedure": "Contact mis, réalisez un balayage complet et consultez l’état de communication ainsi que le statut de 516D88."
   },
   {
    "attendu": "À titre indicatif, environ 12,4 à 12,7 V au repos sur une batterie chargée et une tension généralement supérieure à 9,6 V pendant le démarrage. Les valeurs dépendent notamment de la température et de la batterie.",
    "nom": "État de la batterie",
    "outil": "Multimètre ou testeur de batterie",
    "procedure": "Mesurez aux bornes de la batterie au repos, puis pendant le démarrage si le véhicule peut être démarré sans risque."
   },
   {
    "attendu": "Alimentations conformes au schéma, proches de la tension batterie lorsqu’elles sont sollicitées; chute de tension de masse faible, à titre indicatif inférieure à 0,2 V sous charge.",
    "nom": "Alimentation et masse des calculateurs",
    "outil": "Multimètre et schéma électrique",
    "procedure": "Contrôlez les fusibles et, uniquement avec les broches identifiées par le schéma, les alimentations et masses des calculateurs ABS et frein de parking."
   }
  ],
  "titre": "Défaut de communication multiplexée",
  "validation": [
   "Les calculateurs ABS et frein de parking communiquent de façon stable avec le K7.",
   "Aucun défaut 516D88 actuel ne revient après effacement et plusieurs cycles de contact.",
   "Le frein de parking serre et se desserre normalement, sans voyant persistant."
  ],
  "video_query": "Renault Mégane 3 Scénic 3 défaut frein de parking électrique communication multiplexée diagnostic batterie masse"
 },
 "D00486": {
  "avertissement": "Avant toute intervention sur le freinage ou ses connecteurs, relevez d’abord les défauts, immobilisez le véhicule et calez les roues. Pour une intervention électrique, coupez le contact, débranchez la borne négative de la batterie selon la procédure et attendez le délai indiqué dans la revue technique. Ne mesurez jamais au multimètre un circuit pyrotechnique d’airbag ou de prétensionneur. Ne déposez jamais le moteur de frein de parking sans consigne explicite de la procédure constructeur.",
  "causes": [
   "Cause commune la plus probable : batterie faible, mauvaise cosse ou mauvaise masse, entraînant une information de vitesse absente ou erronée.",
   "Calculateur ABS hors tension ou ne communiquant pas; la vitesse véhicule est souvent fournie par l’ABS sur le réseau.",
   "Défaut de connecteur, de faisceau multiplexé ou de branchement entre ABS et frein de parking.",
   "Signal de vitesse réellement incohérent, à confirmer dans les données en direct avant d’incriminer un capteur de roue.",
   "Défaut interne du calculateur ABS, seulement après contrôle de son alimentation, de sa masse et du réseau."
  ],
  "code": "D00486",
  "difficulte": 2,
  "effacement": "Avec le K7, sauvegardez le rapport puis effacez le défaut dans le calculateur où il est enregistré, ainsi que les défauts liés dans l’ABS et le frein de parking. Faites un nouveau balayage après remise du contact et, si les freins fonctionnent normalement, après un essai prudent. Si l’information de vitesse reste absente en données réelles, l’effacement ne réparera pas la cause.",
  "etapes": [
   {
    "detail": "Vérifiez dans le rapport K7 quel calculateur a enregistré D00486 et notez si le calculateur ABS répond.",
    "titre": "Identifier le calculateur source"
   },
   {
    "detail": "Contrôlez la batterie et les cosses avant de rechercher une panne de capteur. Une tension instable peut provoquer plusieurs défauts de réseau simultanés.",
    "titre": "Écarter une tension faible"
   },
   {
    "detail": "Dans les données en direct, comparez la vitesse véhicule et les vitesses de roues disponibles. À l’arrêt, elles doivent être nulles; en déplacement, elles doivent évoluer de façon cohérente.",
    "titre": "Comparer les vitesses mesurées"
   },
   {
    "detail": "Si le K7 ne communique pas avec l’ABS ou si les données sont absentes, vérifiez ses fusibles, alimentations, masses et connecteurs avec le schéma du véhicule.",
    "titre": "Contrôler l’ABS et le faisceau"
   },
   {
    "detail": "Ne remplacez un capteur de roue que si les données ou contrôles adaptés désignent cette roue. Réparez la cause identifiée, puis faites une relecture complète.",
    "titre": "Réparer la cause confirmée"
   }
  ],
  "gravite": "À vérifier rapidement. Évitez de rouler si un voyant ABS ou freinage est allumé, si le frein de parking est indisponible ou si le comportement du freinage est anormal.",
  "outils": [
   "K7 avec données en direct ABS et frein de parking",
   "Multimètre et testeur de batterie",
   "Schéma électrique du véhicule",
   "Cales de roues et matériel de levage adapté si une inspection de roue est nécessaire"
  ],
  "pieces": [
   "Batterie 12 V, si nécessaire : environ 100 à 250 €",
   "Cosse, câble de masse ou réparation de faisceau : environ 10 à 100 € de pièces",
   "Capteur de vitesse de roue, uniquement si confirmé : environ 20 à 80 € selon version",
   "Calculateur ABS : plusieurs centaines d’euros, sans compter une éventuelle configuration; ne pas le remplacer sur le seul code D00486"
  ],
  "signification": "Le calculateur concerné ne reçoit pas une information de vitesse véhicule exploitable. Sur cette architecture, cette information peut provenir du calculateur ABS et être transmise par le réseau multiplexé. Le code ne désigne donc pas automatiquement un capteur de roue défectueux.",
  "symptomes": [
   "Défaut de frein de parking ou fonction automatique momentanément indisponible",
   "Vitesse véhicule absente ou incohérente dans les données du K7",
   "Voyant ABS ou plusieurs défauts réseau si l’ABS ne communique plus",
   "Aucun symptôme de conduite possible si le défaut est seulement mémorisé"
  ],
  "systeme": "Information de vitesse véhicule transmise à l’ABS et au frein de parking",
  "temps_min": 45,
  "tests": [
   {
    "attendu": "Vitesse de véhicule nulle à l’arrêt; en déplacement, les valeurs des roues évoluent de façon comparable et la vitesse véhicule augmente sans coupure manifeste. Ne faites cet essai que si le freinage est sûr.",
    "nom": "Données de vitesse en direct",
    "outil": "K7",
    "procedure": "Consultez les vitesses de roues et la vitesse véhicule dans l’ABS puis, si disponible, dans le frein de parking. Comparez les valeurs à l’arrêt puis lors d’un essai prudent."
   },
   {
    "attendu": "Le calculateur ABS communique et aucun message d’absence de communication n’est présent.",
    "nom": "Communication ABS",
    "outil": "K7",
    "procedure": "Lancez un balayage complet des calculateurs et vérifiez l’état de communication de l’ABS et du frein de parking."
   },
   {
    "attendu": "À titre indicatif, environ 12,4 à 12,7 V au repos sur une batterie chargée et généralement plus de 9,6 V pendant le démarrage; valeurs à confirmer selon température et documentation.",
    "nom": "Contrôle de tension",
    "outil": "Testeur de batterie ou multimètre",
    "procedure": "Mesurez la batterie au repos et pendant le démarrage, puis inspectez les cosses et masses accessibles."
   }
  ],
  "titre": "Information de vitesse véhicule absente",
  "validation": [
   "La vitesse véhicule et les vitesses de roues sont cohérentes dans les données en direct.",
   "Le calculateur ABS communique sans interruption.",
   "D00486 ne revient pas après effacement et essai prudent, et les fonctions de frein de parking sont normales."
  ],
  "video_query": "Renault Mégane 3 Scénic 3 D00486 vitesse véhicule ABS données en direct diagnostic"
 },
 "C12900": {
  "avertissement": "Avant toute intervention sur le freinage ou ses connecteurs, relevez d’abord les défauts, immobilisez le véhicule et calez les roues. Pour une intervention électrique, coupez le contact, débranchez la borne négative de la batterie selon la procédure et attendez le délai indiqué dans la revue technique. Ne mesurez jamais au multimètre un circuit pyrotechnique d’airbag ou de prétensionneur. Ne déposez jamais le moteur de frein de parking sans consigne explicite de la procédure constructeur.",
  "causes": [
   "Cause commune la plus probable : batterie faible, cosse oxydée ou masse défectueuse, provoquant la perte d’émission de messages ABS.",
   "Fusible, alimentation ou masse du calculateur ABS défaillant; le calculateur peut alors être réellement hors tension.",
   "Connecteur ABS mal verrouillé, oxydé ou humide.",
   "Faisceau ou réseau multiplexé endommagé entre l’ABS et les autres calculateurs.",
   "Panne interne du calculateur ABS, à confirmer seulement après contrôle de son alimentation, de ses masses et du réseau."
  ],
  "code": "C12900",
  "difficulte": 3,
  "effacement": "Après avoir sauvegardé le rapport et réparé la cause, utilisez le K7 pour effacer les défauts de l’ABS, du frein de parking et des autres calculateurs concernés. Si l’ABS ne répond pas au K7, le code ne pourra pas être correctement confirmé ou effacé dans ce calculateur : contrôlez d’abord ses alimentations, masses et sa communication. Relisez tous les modules après remise du contact.",
  "etapes": [
   {
    "detail": "Confirmez quels calculateurs répondent au K7. Notez si l’ABS est absent de la liste ou s’il répond malgré le code.",
    "titre": "Vérifier la communication ABS"
   },
   {
    "detail": "Testez la batterie et inspectez les cosses et les points de masse accessibles. Une batterie faible est une cause commune plausible avec les autres codes.",
    "titre": "Contrôler batterie et masses"
   },
   {
    "detail": "À partir du schéma électrique correspondant au véhicule, contrôlez les fusibles et les alimentations du calculateur ABS. Une vérification visuelle seule ne suffit pas toujours.",
    "titre": "Vérifier les alimentations ABS"
   },
   {
    "detail": "Après coupure du contact et respect de la procédure, inspectez le connecteur ABS et le faisceau visible; recherchez corrosion, eau, broche reculée ou dommage.",
    "titre": "Inspecter connecteur et faisceau"
   },
   {
    "detail": "Ne concluez à un calculateur hors service qu’après confirmation de ses alimentations, de ses masses et de la continuité de communication selon le schéma. Réparez puis relisez tous les calculateurs.",
    "titre": "Confirmer avant remplacement"
   }
  ],
  "gravite": "À vérifier rapidement. Arrêt immédiat si le voyant rouge de freinage s’allume, si la pédale est anormale ou si le frein de parking ne retient pas le véhicule.",
  "outils": [
   "K7 avec accès à l’ABS, au frein de parking et au tableau de bord",
   "Multimètre pour alimentations non pyrotechniques",
   "Testeur de batterie",
   "Schéma électrique et repérage des fusibles",
   "Éclairage et outils à main"
  ],
  "pieces": [
   "Batterie 12 V, si testée faible : environ 100 à 250 €",
   "Fusible ou connectique : environ 2 à 50 € selon l’élément",
   "Câble de masse ou réparation de faisceau : environ 10 à 100 € de pièces",
   "Calculateur ABS réparé, reconditionné ou remplacé : plusieurs centaines d’euros, avec programmation ou configuration possible"
  ],
  "signification": "Le calculateur qui a enregistré C12900 indique qu’il ne reçoit pas l’émission multiplexée attendue du calculateur ABS. Cela peut simplement signifier que l’ABS est hors tension ou ne communique plus; le code ne prouve pas à lui seul une panne interne de l’ABS.",
  "symptomes": [
   "Voyant ABS/ESP ou message de freinage",
   "Plusieurs calculateurs signalent une absence de messages ABS",
   "Frein de parking électrique limité ou indisponible",
   "Perte possible de fonctions ABS/ESP; l’effet exact dépend des voyants et défauts présents"
  ],
  "systeme": "Calculateur ABS/ESP et réseau multiplexé",
  "temps_min": 60,
  "tests": [
   {
    "attendu": "Le calculateur ABS répond au K7. Si la communication est absente, les autres contrôles d’alimentation et de masse deviennent prioritaires.",
    "nom": "Communication avec l’ABS",
    "outil": "K7",
    "procedure": "Effectuez un balayage complet puis tentez une lecture directe du calculateur ABS. Notez les modules qui déclarent l’absence de ses messages."
   },
   {
    "attendu": "Chaque alimentation identifiée est présente selon le schéma; les masses ne présentent pas de chute importante sous charge, à titre indicatif moins de 0,2 V.",
    "nom": "Fusibles, alimentations et masses ABS",
    "outil": "Multimètre et schéma électrique",
    "procedure": "Contrôlez les fusibles puis les alimentations et masses au connecteur ABS uniquement avec les broches identifiées par la documentation."
   },
   {
    "attendu": "Batterie généralement autour de 12,4 à 12,7 V au repos lorsqu’elle est chargée; généralement plus de 9,6 V au démarrage, à titre indicatif.",
    "nom": "Test batterie",
    "outil": "Testeur de batterie ou multimètre",
    "procedure": "Testez la batterie au repos et au démarrage, puis vérifiez le serrage et l’état des cosses."
   }
  ],
  "titre": "Émission multiplexée ABS absente",
  "validation": [
   "L’ABS communique à nouveau avec le K7 et avec les autres calculateurs.",
   "Aucun défaut C12900 actuel ne revient après effacement et cycles de contact.",
   "Les voyants de freinage/ABS s’éteignent normalement et le frein de parking fonctionne sans anomalie."
  ],
  "video_query": "Renault Mégane 3 Scénic 3 C12900 ABS absent communication alimentation masse diagnostic"
 },
 "C15500": {
  "avertissement": "Avant toute intervention sur le freinage ou ses connecteurs, relevez d’abord les défauts, immobilisez le véhicule et calez les roues. Pour une intervention électrique, coupez le contact, débranchez la borne négative de la batterie selon la procédure et attendez le délai indiqué dans la revue technique. Ne mesurez jamais au multimètre un circuit pyrotechnique d’airbag ou de prétensionneur. Ne déposez jamais le moteur de frein de parking sans consigne explicite de la procédure constructeur.",
  "causes": [
   "Cause commune la plus probable : batterie faible ou mauvaise masse, susceptible de perturber plusieurs émissions multiplexées.",
   "Alimentation, fusible ou masse du tableau de bord défaillant.",
   "Connecteur du tableau de bord ou faisceau multiplexé mal connecté, oxydé ou endommagé.",
   "Calculateur ABS hors tension ou messages amont manquants, entraînant un défaut secondaire de cohérence dans d’autres calculateurs.",
   "Défaut interne du tableau de bord ou d’un calculateur, à retenir seulement après les contrôles électriques et réseau."
  ],
  "code": "C15500",
  "difficulte": 2,
  "effacement": "Avec le K7, sauvegardez le rapport puis effacez le défaut dans le calculateur qui l’a enregistré, ainsi que les défauts associés dans l’ABS et le frein de parking. Remettez le contact et relisez l’ensemble des modules. Si le tableau de bord ne communique pas, ne concluez pas à un défaut interne avant d’avoir contrôlé son alimentation, sa masse et son réseau.",
  "etapes": [
   {
    "detail": "Vérifiez dans le rapport K7 si le tableau de bord répond et quel calculateur a mémorisé C15500.",
    "titre": "Localiser le défaut"
   },
   {
    "detail": "Contrôlez la batterie, ses cosses et les masses principales. Plusieurs défauts multiplexés en même temps orientent d’abord vers une alimentation commune.",
    "titre": "Contrôler la tension générale"
   },
   {
    "detail": "Avec le schéma du véhicule, vérifiez les fusibles, alimentations et masses du tableau de bord. N’extrayez pas le combiné sans nécessité.",
    "titre": "Vérifier alimentation et masse"
   },
   {
    "detail": "Inspectez uniquement les connecteurs accessibles selon la procédure; recherchez broche déformée, oxydation, humidité ou faisceau pincé.",
    "titre": "Inspecter la connectique"
   },
   {
    "detail": "Réparez la cause constatée, puis effacez et relisez les défauts du tableau de bord, de l’ABS et du frein de parking.",
    "titre": "Effacer et contrôler"
   }
  ],
  "gravite": "À vérifier rapidement. Si le tableau de bord affiche un voyant rouge de freinage ou si le frein de parking ne fonctionne pas, immobilisez le véhicule.",
  "outils": [
   "K7 capable d’interroger le tableau de bord et les calculateurs de freinage",
   "Testeur de batterie ou multimètre",
   "Schéma électrique correspondant au véhicule",
   "Outils de dépose adaptés uniquement si l’accès aux connecteurs est nécessaire"
  ],
  "pieces": [
   "Batterie 12 V, si nécessaire : environ 100 à 250 €",
   "Fusible, cosse ou connecteur : environ 2 à 50 €",
   "Réparation de faisceau ou de masse : environ 10 à 100 € de pièces",
   "Tableau de bord ou calculateur concerné : coût très variable, souvent plusieurs centaines d’euros; diagnostic et configuration à prévoir"
  ],
  "signification": "Le code signale l’absence d’une émission multiplexée attendue du tableau de bord. Il faut vérifier le libellé et le calculateur émetteur indiqués par le K7, car un défaut C15500 peut être secondaire à une baisse de tension ou à un autre calculateur absent du réseau.",
  "symptomes": [
   "Message ou voyant de frein de parking",
   "Voyants ou informations de tableau de bord absents ou intermittents",
   "Défauts de communication enregistrés dans plusieurs calculateurs",
   "Aucun symptôme apparent si le défaut est mémorisé et non actuel"
  ],
  "systeme": "Tableau de bord et réseau multiplexé, avec effets possibles sur le frein de parking",
  "temps_min": 45,
  "tests": [
   {
    "attendu": "Le tableau de bord répond au K7; l’état de communication reste stable après plusieurs cycles de contact.",
    "nom": "Communication avec le tableau de bord",
    "outil": "K7",
    "procedure": "Interrogez directement le tableau de bord, puis effectuez un balayage complet pour identifier les autres calculateurs qui signalent C15500."
   },
   {
    "attendu": "À titre indicatif, environ 12,4 à 12,7 V au repos sur une batterie chargée; généralement plus de 9,6 V au démarrage.",
    "nom": "État de la batterie",
    "outil": "Multimètre ou testeur de batterie",
    "procedure": "Mesurez la tension au repos et pendant le démarrage; inspectez les cosses et les masses principales."
   },
   {
    "attendu": "Fusibles et alimentations conformes au schéma; masse stable, avec une faible chute de tension, à titre indicatif inférieure à 0,2 V sous charge.",
    "nom": "Alimentation du tableau de bord",
    "outil": "Multimètre et schéma électrique",
    "procedure": "Contrôlez les fusibles et les alimentations/masse aux points identifiés dans la documentation, sans sonder de broches non identifiées."
   }
  ],
  "titre": "Émission multiplexée du tableau de bord absente",
  "validation": [
   "Le tableau de bord communique régulièrement avec le K7.",
   "Les informations et voyants liés au frein de parking s’affichent normalement.",
   "C15500 ne revient pas après effacement, remise du contact et relecture complète."
  ],
  "video_query": "Renault Mégane 3 Scénic 3 C15500 tableau de bord émission multiplexée diagnostic batterie"
 },
 "C41800": {
  "avertissement": "Avant toute intervention sur le freinage ou ses connecteurs, relevez d’abord les défauts, immobilisez le véhicule et calez les roues. Pour une intervention électrique, coupez le contact, débranchez la borne négative de la batterie selon la procédure et attendez le délai indiqué dans la revue technique. Ne mesurez jamais au multimètre un circuit pyrotechnique d’airbag ou de prétensionneur. Ne déposez jamais le moteur de frein de parking sans consigne explicite de la procédure constructeur.",
  "causes": [
   "Cause commune la plus probable : batterie faible, cosse ou masse défectueuse, rendant les messages ABS intermittents ou incohérents.",
   "Calculateur ABS hors tension ou alimentation instable.",
   "Connecteur ou faisceau multiplexé endommagé, oxydé ou perturbé.",
   "Donnée de vitesse réellement incohérente provenant d’un capteur ou de son faisceau, à confirmer par les données en direct.",
   "Défaut interne du calculateur ABS, à envisager seulement après vérification de ses alimentations, masses et du réseau."
  ],
  "code": "C41800",
  "difficulte": 3,
  "effacement": "Sauvegardez le rapport K7, corrigez d’abord l’éventuelle cause commune de tension ou de communication, puis effacez les défauts de l’ABS, du frein de parking et des autres calculateurs concernés. Relisez après remise du contact et après un essai prudent seulement si le freinage est normal. Un défaut qui revient en données actuelles demande un diagnostic complémentaire.",
  "etapes": [
   {
    "detail": "Relevez les calculateurs qui signalent C41800 et vérifiez si l’ABS communique normalement avec le K7.",
    "titre": "Lire tous les calculateurs"
   },
   {
    "detail": "Testez la batterie et inspectez les cosses et masses. Une tension faible peut rendre les messages multiplexés invalides sans panne matérielle de l’ABS.",
    "titre": "Écarter une alimentation faible"
   },
   {
    "detail": "Dans les données en direct, comparez les vitesses de roues, la vitesse véhicule et les informations ABS reprises par le frein de parking.",
    "titre": "Comparer les données ABS"
   },
   {
    "detail": "Si les valeurs sont incohérentes ou intermittentes, inspectez le faisceau et les connecteurs concernés; contrôlez les alimentations et masses de l’ABS avec le schéma.",
    "titre": "Contrôler le circuit concerné"
   },
   {
    "detail": "Ne remplacez ni capteur ni calculateur sans avoir identifié la donnée ou le circuit fautif. Réparez, effacez avec le K7 et relisez tous les modules.",
    "titre": "Réparer sans remplacer au hasard"
   }
  ],
  "gravite": "À vérifier rapidement. Évitez de rouler si le voyant ABS/freinage est allumé, si le frein de parking est indisponible ou si une donnée de vitesse est incohérente.",
  "outils": [
   "K7 avec données en direct ABS et frein de parking",
   "Multimètre et testeur de batterie",
   "Schéma électrique correspondant au VIN",
   "Équipement de levage et cales si une inspection de capteur ou de faisceau de roue est nécessaire"
  ],
  "pieces": [
   "Batterie 12 V, si nécessaire : environ 100 à 250 €",
   "Réparation de connecteur ou faisceau : environ 10 à 100 € de pièces",
   "Capteur de roue, uniquement si le contrôle le désigne : environ 20 à 80 € selon version",
   "Calculateur ABS réparé ou remplacé : plusieurs centaines d’euros, avec programmation possible"
  ],
  "signification": "Le calculateur signale que des informations multiplexées provenant de l’ABS sont invalides ou incohérentes. Le code ne désigne pas directement une pièce : il faut comparer les données en direct et vérifier d’abord la cause commune très plausible avec les autres défauts, notamment une batterie, une masse ou une alimentation ABS défaillante.",
  "symptomes": [
   "Voyant ABS/ESP ou message de frein de parking",
   "Fonctions automatiques du frein de parking indisponibles",
   "Vitesse véhicule ou vitesse d’une roue incohérente dans les données K7",
   "Plusieurs défauts de communication ou de cohérence enregistrés ensemble"
  ],
  "systeme": "ABS/ESP et cohérence des informations multiplexées",
  "temps_min": 60,
  "tests": [
   {
    "attendu": "L’ABS communique et les informations de vitesse sont plausibles; à l’arrêt, les vitesses doivent être nulles. En déplacement prudent, elles doivent évoluer de façon cohérente.",
    "nom": "Données ABS en direct",
    "outil": "K7",
    "procedure": "Consultez les vitesses de roues et la vitesse véhicule. Comparez les données ABS avec celles visibles dans le calculateur de frein de parking, si disponibles."
   },
   {
    "attendu": "Alimentations conformes au schéma et masses stables; à titre indicatif, chute de tension de masse inférieure à 0,2 V sous charge.",
    "nom": "Alimentation et masse ABS",
    "outil": "Multimètre et schéma électrique",
    "procedure": "Contrôlez les fusibles, alimentations et masses du calculateur ABS aux points identifiés dans la documentation."
   },
   {
    "attendu": "Batterie chargée autour de 12,4 à 12,7 V au repos et généralement au-dessus de 9,6 V au démarrage, à titre indicatif.",
    "nom": "Tension batterie",
    "outil": "Testeur de batterie ou multimètre",
    "procedure": "Mesurez la batterie au repos et pendant le démarrage puis inspectez les cosses et masses principales."
   }
  ],
  "titre": "Informations multiplexées ABS invalides",
  "validation": [
   "Les données ABS et de vitesse sont cohérentes à l’arrêt et lors d’un essai prudent.",
   "Le calculateur ABS communique sans interruption.",
   "C41800 ne revient pas comme défaut actuel après effacement et relecture complète."
  ],
  "video_query": "Renault Mégane 3 Scénic 3 C41800 informations multiplexées ABS invalides diagnostic"
 },
 "922C12": {
  "avertissement": "Si le voyant rouge de pression d’huile reste allumé moteur tournant, ou si le moteur claque, coupez immédiatement le moteur et ne roulez pas. Un défaut électrique ne prouve pas que la pression d’huile mécanique est correcte.",
  "causes": [
   "Fil du capteur/contacteur frotté ou écrasé et mis en contact avec un +12 V",
   "Connecteur du capteur oxydé, humide ou endommagé",
   "Capteur/contacteur défectueux ou pièce de mauvaise référence",
   "Réparation antérieure, accessoire ou épissure ayant relié le fil au +12 V",
   "Entrée du calculateur moteur ou de l’UPC défectueuse, à envisager seulement après contrôle du faisceau"
  ],
  "code": "922C12",
  "difficulte": 3,
  "effacement": "Au K7, sauvegardez d’abord le rapport et l’état du défaut, puis effacez la mémoire du calculateur qui a enregistré le code (moteur ou UPC selon le rapport). Coupez le contact, remettez-le, relisez le défaut. S’il revient présent, ne vous contentez pas de l’effacer : réparez le circuit. Après réparation, contrôlez les données moteur et relisez les défauts après un démarrage bref uniquement si aucun voyant rouge ne reste allumé.",
  "etapes": [
   {
    "detail": "Moteur à l’arrêt et véhicule à plat, vérifiez le niveau à la jauge. Si le niveau est sous le minimum, ne démarrez pas avant d’avoir corrigé la cause et remis l’huile appropriée.",
    "titre": "Sécuriser le moteur"
   },
   {
    "detail": "Avec le K7, confirmez le calculateur émetteur, le libellé complet et le statut présent/mémorisé. Notez les autres défauts de tension ou de pression.",
    "titre": "Confirmer le défaut"
   },
   {
    "detail": "Contact coupé, inspectez le connecteur et le faisceau jusqu’au premier point accessible : frottement, huile ou eau dans la prise, broche repoussée, réparation non d’origine. Attendez le refroidissement avant de toucher au capteur.",
    "titre": "Inspecter le faisceau"
   },
   {
    "detail": "Pour une mesure de résistance, débranchez la batterie et isolez le capteur et le calculateur conformément au schéma électrique. Contrôlez le fil de signal : il ne doit pas être en continuité avec un fil +12 V si le schéma n’en prévoit pas. Ne mesurez jamais une résistance sur un circuit alimenté.",
    "titre": "Rechercher un court-circuit"
   },
   {
    "detail": "Si le voyant de pression reste allumé ou si le signal reste incohérent, faites mesurer la pression réelle avec un manomètre adapté. Comparez la mesure aux données de réparation du moteur exact avant de remplacer le capteur ou de poursuivre l’essai.",
    "titre": "Vérifier la pression réelle"
   }
  ],
  "gravite": "Arrêt immédiat si voyant rouge de pression d’huile ou bruit moteur ; sinon à vérifier rapidement.",
  "outils": [
   "Valise K7 avec accès Renault aux calculateurs concernés",
   "Schéma électrique correspondant au moteur et à l’année",
   "Multimètre numérique",
   "Outils usuels et, si nécessaire, manomètre de pression d’huile avec adaptateur approprié"
  ],
  "pieces": [
   "Capteur/contacteur de pression d’huile : environ 10 à 50 € selon moteur",
   "Connecteur ou réparation de faisceau : environ 5 à 40 €",
   "Calculateur/UPC : environ 150 à 600 € en échange standard ou occasion, seulement après diagnostic confirmé"
  ],
  "signification": "Le circuit du capteur/contacteur de pression d’huile est détecté en court-circuit vers le +12 V. Le défaut peut concerner le faisceau, le capteur ou plus rarement l’entrée du calculateur ; il ne confirme ni n’exclut une pression d’huile réellement insuffisante.",
  "symptomes": [
   "Voyant rouge de pression d’huile allumé ou intermittent",
   "Message d’alerte au tableau de bord",
   "Défaut présent sans symptôme mécanique si la panne est limitée au circuit électrique",
   "Dans le cas d’une vraie pression insuffisante : cliquetis ou claquement moteur"
  ],
  "systeme": "Moteur — circuit du capteur/contacteur de pression d’huile, surveillé par le calculateur moteur ou l’UPC selon la version.",
  "temps_min": 75,
  "tests": [
   {
    "attendu": "Niveau entre les repères mini et maxi, véhicule à plat. Si le niveau est bas, rechercher une fuite ou une consommation avant tout essai moteur.",
    "nom": "Niveau d’huile",
    "outil": "Jauge d’huile",
    "procedure": "Moteur arrêté depuis quelques minutes et véhicule sur sol plat, lisez la jauge et vérifiez aussi l’absence de fuite importante sous le véhicule."
   },
   {
    "attendu": "Le K7 doit préciser le calculateur, le statut du défaut et, si disponible, l’état du signal. Ne déduisez pas une valeur de pression d’un simple code électrique.",
    "nom": "Lecture des états au K7",
    "outil": "K7",
    "procedure": "Lisez le défaut dans le calculateur concerné, consultez les paramètres associés et comparez contact mis/moteur arrêté puis moteur tournant seulement si le voyant rouge s’éteint normalement."
   },
   {
    "attendu": "Avec les composants isolés, absence de continuité entre le fil de signal et une alimentation +12 V non prévue par le schéma. La valeur exacte dépend du montage.",
    "nom": "Isolement du fil de signal",
    "outil": "Multimètre et schéma électrique",
    "procedure": "Batterie débranchée, capteur et calculateur isolés, mesurez la continuité du fil vers les conducteurs d’alimentation accessibles. Ne faites pas de mesure ohmique sur un circuit alimenté."
   },
   {
    "attendu": "Pression conforme aux valeurs de la documentation de réparation pour le moteur, la température d’huile et le régime concernés ; aucune valeur universelle ne peut être donnée pour toutes les versions.",
    "nom": "Pression mécanique réelle",
    "outil": "Manomètre d’huile et adaptateur moteur",
    "procedure": "Si le voyant persiste, faites monter un manomètre à la place du capteur et suivez la procédure de la revue technique. Arrêtez immédiatement si la pression est insuffisante."
   }
  ],
  "titre": "Capteur de pression d’huile : court-circuit au +12 V",
  "validation": [
   "Le défaut 922C12 ne revient pas comme présent après effacement et nouvel essai.",
   "Le voyant de pression d’huile s’éteint normalement au démarrage.",
   "La pression mécanique est conforme si le voyant ou un doute de pression a motivé le contrôle.",
   "Aucune fuite d’huile ni détérioration du faisceau n’est visible."
  ],
  "video_query": "Renault Mégane 3 Scénic 3 diagnostic capteur pression huile court circuit +12V faisceau"
 },
 "922C64": {
  "avertissement": "Si le voyant rouge de pression d’huile reste allumé moteur tournant, ou si le moteur fait un bruit anormal, coupez immédiatement le moteur. Ne remplacez pas le capteur avant d’avoir écarté une pression d’huile réellement insuffisante.",
  "causes": [
   "Signal du capteur incohérent à cause d’un mauvais contact, d’une oxydation ou d’un fil endommagé",
   "Capteur/contacteur de pression d’huile défectueux ou inadapté",
   "Niveau d’huile bas, huile inadaptée ou filtre à huile incorrect pouvant produire une pression anormale",
   "Pression réelle insuffisante liée à une fuite, à la pompe ou à l’usure moteur",
   "Défaut de l’entrée calculateur, après exclusion du capteur, du faisceau et de la pression mécanique"
  ],
  "code": "922C64",
  "difficulte": 3,
  "effacement": "Au K7, sauvegardez le rapport, puis effacez le code dans le calculateur qui l’a émis. Coupez et remettez le contact, puis relisez le statut. Faites un essai moteur seulement si le voyant rouge s’éteint normalement. Relisez ensuite les défauts présents et mémorisés ; si le code revient, traitez la cause au lieu de répéter l’effacement.",
  "etapes": [
   {
    "detail": "Vérifiez d’abord le niveau, l’aspect et la spécification de l’huile, ainsi que l’absence de fuite. Ne faites pas tourner le moteur si le voyant rouge reste allumé.",
    "titre": "Contrôler l’huile"
   },
   {
    "detail": "Avec le K7, confirmez le libellé complet et le calculateur concerné. Le sous-type 64 correspond généralement à une incohérence de signal ; le libellé exact peut varier selon la version et le calculateur.",
    "titre": "Préciser le défaut"
   },
   {
    "detail": "Contrôlez la prise du capteur et le faisceau : broches détendues, humidité, huile, frottement contre le moteur ou une pièce métallique. Réparez le câblage avant de remplacer des composants.",
    "titre": "Inspecter le circuit"
   },
   {
    "detail": "Comparez les paramètres du K7 contact mis/moteur arrêté puis moteur tournant, uniquement si aucun signe d’alerte ne l’interdit. La transition attendue dépend du type de capteur monté ; consultez le schéma et les données de réparation du moteur.",
    "titre": "Comparer le signal"
   },
   {
    "detail": "Si l’alerte persiste ou si la donnée reste douteuse, mesurez la pression avec un manomètre adapté et comparez-la à la documentation du moteur exact avant de décider d’une réparation mécanique.",
    "titre": "Écarter une panne mécanique"
   }
  ],
  "gravite": "Arrêt immédiat si voyant rouge de pression d’huile ou bruit moteur ; sinon à vérifier rapidement.",
  "outils": [
   "Valise K7 avec données Renault",
   "Schéma électrique et documentation du moteur exact",
   "Multimètre numérique",
   "Manomètre de pression d’huile et adaptateur, si nécessaire"
  ],
  "pieces": [
   "Capteur/contacteur de pression d’huile : environ 10 à 50 € selon le moteur",
   "Connecteur ou réparation de faisceau : environ 5 à 40 €",
   "Huile et filtre conformes à la version : environ 35 à 100 € selon capacité et qualité",
   "Pompe à huile ou pièces moteur : prix très variable, diagnostic mécanique préalable indispensable"
  ],
  "signification": "Défaut de circuit ou signal non plausible du capteur de pression d’huile. Le sous-type 64 est généralement associé à une incohérence de plausibilité, mais il faut confirmer le libellé Renault complet dans le K7. Le code seul ne permet pas de conclure que le capteur est la seule cause.",
  "symptomes": [
   "Voyant de pression d’huile ou message d’alerte",
   "Défaut enregistré sans symptôme si l’incohérence est intermittente",
   "Valeur ou état de pression instable dans les paramètres du K7, si cette donnée est disponible",
   "Bruit mécanique en cas de pression réellement insuffisante"
  ],
  "systeme": "Moteur — mesure ou surveillance de la pression d’huile par le calculateur moteur/UPC selon la version.",
  "temps_min": 90,
  "tests": [
   {
    "attendu": "Niveau entre mini et maxi, sans fuite majeure. Une huile ou un filtre non conforme doit être corrigé avant d’interpréter la mesure.",
    "nom": "Contrôle de base de la lubrification",
    "outil": "Jauge et inspection visuelle",
    "procedure": "Véhicule à plat, moteur arrêté depuis quelques minutes, contrôlez le niveau puis inspectez le dessous du moteur et le filtre."
   },
   {
    "attendu": "État du signal cohérent avec les conditions moteur et aucune valeur figée ou intermittente inexpliquée ; la logique exacte dépend du capteur monté.",
    "nom": "Données du capteur",
    "outil": "K7",
    "procedure": "Lisez les paramètres associés au capteur contact mis/moteur arrêté puis, uniquement si sûr, moteur tournant. Comparez-les aux informations de réparation de la motorisation."
   },
   {
    "attendu": "Prise propre et serrée ; fils continus et sans court-circuit ou coupure selon le schéma. Les valeurs de broches et de résistance sont spécifiques au moteur.",
    "nom": "Faisceau et connecteur",
    "outil": "Multimètre et schéma électrique",
    "procedure": "Contact coupé et circuit isolé comme indiqué dans le schéma, inspectez le connecteur puis contrôlez la continuité et l’isolement du fil. N’appliquez pas de tension externe au calculateur."
   },
   {
    "attendu": "Pression dans la plage constructeur correspondant au régime et à la température d’huile mesurés ; vérifiez la revue technique, car la valeur varie selon le moteur.",
    "nom": "Contrôle au manomètre",
    "outil": "Manomètre d’huile avec adaptateur",
    "procedure": "Remplacez temporairement le capteur par le manomètre et suivez la procédure de mesure du moteur exact. Interrompez l’essai dès qu’une pression insuffisante est constatée."
   }
  ],
  "titre": "Capteur de pression d’huile : signal incohérent",
  "validation": [
   "Le défaut ne revient pas comme présent après effacement et essai contrôlé.",
   "Le signal lu au K7 est cohérent avec le fonctionnement du moteur et le type de capteur.",
   "La pression mécanique est conforme si elle a dû être contrôlée.",
   "Aucun voyant rouge, bruit anormal ou fuite n’apparaît après l’intervention."
  ],
  "video_query": "Renault Mégane 3 diagnostic pression huile capteur signal incohérent manomètre"
 },
 "920F81": {
  "avertissement": "Éloignez les mains, vêtements et outils de la courroie et des pièces tournantes moteur en marche. Une alerte de charge accompagnée d’une baisse de tension ou de plusieurs voyants impose de rejoindre un lieu sûr et de faire contrôler le véhicule rapidement.",
  "causes": [
   "Connecteur de commande ou de retour d’alternateur desserré, oxydé ou contaminé",
   "Fil de liaison UPC-alternateur coupé, frotté ou en court-circuit",
   "Alternateur ou régulateur défectueux",
   "Batterie faible ou connexions de batterie et de masse résistives",
   "UPC défectueuse ou problème de configuration, après vérification du câblage et de l’alternateur"
  ],
  "code": "920F81",
  "difficulte": 3,
  "effacement": "Au K7, sauvegardez le rapport, puis effacez le défaut dans l’UPC ou le calculateur qui l’a enregistré. Coupez le contact, redémarrez et contrôlez les paramètres de charge et de communication alternateur. Relisez les défauts après un essai avec des consommateurs électriques ; si le défaut revient présent, reprenez les contrôles de liaison avant de remplacer l’UPC ou l’alternateur.",
  "etapes": [
   {
    "detail": "Vérifiez l’état de la batterie, le serrage des cosses et les masses moteur-carrosserie. Une batterie déchargée peut générer des défauts de communication en cascade.",
    "titre": "Contrôler batterie et masses"
   },
   {
    "detail": "Contact coupé, inspectez la prise d’alternateur et le faisceau vers l’UPC : corrosion, broche reculée, fil coupé ou frotté. Ne débranchez pas l’alternateur moteur tournant.",
    "titre": "Inspecter la liaison"
   },
   {
    "detail": "Avec le schéma exact, contrôlez continuité et isolement des fils, calculateurs et alternateur isolés. Le type de liaison et le brochage varient selon la version ; ne supposez pas une broche ou un protocole.",
    "titre": "Vérifier le faisceau"
   },
   {
    "detail": "Lisez au K7 la demande de charge, le retour alternateur et les défauts associés. Si les données de diagnostic ne permettent pas de trancher, un oscilloscope peut confirmer la présence d’un signal de communication actif conforme au schéma.",
    "titre": "Lire la commande de charge"
   },
   {
    "detail": "Testez la batterie et la charge avec les consommateurs activés, en tenant compte d’une gestion intelligente qui peut faire varier la tension. Comparez les mesures aux conditions et valeurs de la documentation Renault pour la version.",
    "titre": "Tester le système de charge"
   }
  ],
  "gravite": "À vérifier rapidement ; arrêt dans un lieu sûr si le voyant de charge s’allume ou si le moteur risque de caler.",
  "outils": [
   "Valise K7 avec accès à l’UPC et aux paramètres de charge",
   "Multimètre numérique",
   "Schéma électrique de la version et de l’alternateur",
   "Testeur de batterie ; oscilloscope si le signal de communication doit être contrôlé"
  ],
  "pieces": [
   "Réparation de connecteur ou de faisceau : environ 5 à 80 €",
   "Batterie adaptée au véhicule : environ 100 à 250 €",
   "Alternateur : environ 180 à 500 € selon version et échange standard",
   "UPC : environ 150 à 600 € en occasion ou échange standard, après confirmation du défaut"
  ],
  "signification": "La liaison entre l’UPC et l’alternateur est déclarée invalide. Il peut s’agir d’un défaut de communication, de commande ou de retour ; le type de signal varie selon la motorisation et l’équipement. Ce code ne suffit pas à condamner l’alternateur ou l’UPC.",
  "symptomes": [
   "Voyant batterie ou message de charge",
   "Batterie qui se décharge ou démarrage difficile",
   "Tension de charge variable ou insuffisante",
   "Plusieurs défauts électriques apparus après une batterie faible"
  ],
  "systeme": "Charge électrique — liaison UPC-alternateur et gestion de la charge.",
  "temps_min": 90,
  "tests": [
   {
    "attendu": "Une batterie reposée et correctement chargée se situe couramment autour de 12,4 à 12,8 V ; en dessous d’environ 12,2 V, rechargez et testez la batterie avant d’interpréter les autres mesures. Ces repères sont indicatifs.",
    "nom": "État de la batterie",
    "outil": "Multimètre ou testeur de batterie",
    "procedure": "Après repos du véhicule, mesurez la tension aux bornes, puis faites un test de capacité/conductance adapté à la batterie montée."
   },
   {
    "attendu": "La tension doit suivre la stratégie de charge du véhicule. Une plage courante de contrôle est approximativement 13,5 à 14,8 V, mais la gestion intelligente peut faire varier la valeur ; comparez à la consigne K7 et à la documentation.",
    "nom": "Tension de charge",
    "outil": "Multimètre et K7",
    "procedure": "Mesurez aux bornes de batterie moteur tournant, puis sous charge électrique. Lisez en parallèle la consigne et le retour de charge au K7 ; n’accusez pas l’alternateur sur une seule mesure instantanée."
   },
   {
    "attendu": "Aucune coupure ou liaison non prévue entre les conducteurs, selon le schéma ; connecteurs propres et verrouillés.",
    "nom": "Continuité de la liaison",
    "outil": "Multimètre et schéma électrique",
    "procedure": "Moteur arrêté, circuit mis hors tension et composants isolés selon la procédure de réparation, contrôlez les fils entre alternateur et UPC. Ne mesurez pas la résistance sur un circuit alimenté."
   },
   {
    "attendu": "État de communication déclaré valide au K7 ; si un oscilloscope est requis, signal actif conforme au protocole et à la forme d’onde de la documentation.",
    "nom": "Communication alternateur",
    "outil": "K7, éventuellement oscilloscope",
    "procedure": "Consultez l’état de liaison et les défauts associés. Ne sondez un fil de communication qu’avec le brochage et la méthode indiqués pour cette version."
   }
  ],
  "titre": "Liaison UPC-alternateur invalide",
  "validation": [
   "La batterie est en bon état et les connexions de masse sont correctes.",
   "La liaison alternateur-UPC est reconnue valide au K7.",
   "La charge répond aux consignes du véhicule, sans voyant batterie.",
   "Le code 920F81 ne revient pas présent après un essai avec consommateurs électriques."
  ],
  "video_query": "Renault Mégane 3 Scenic 3 défaut liaison UPC alternateur diagnostic charge"
 },
 "F0031C": {
  "avertissement": "N’essayez pas de forcer le toit ouvrant : le mécanisme peut coincer ou casser. Si la dépose de garniture approche un airbag rideau, débranchez la batterie et respectez le délai de mise hors tension prescrit par Renault pour cette version ; ne testez jamais un circuit pyrotechnique au multimètre. Gardez les mains hors des glissières et du mécanisme en mouvement.",
  "causes": [
   "Fusible d’alimentation du calculateur de toit ouvrant coupé ou alimentation absente",
   "Connecteur, masse ou faisceau du calculateur desserré, oxydé ou endommagé",
   "Batterie faible ou chute de tension au moment de la commande",
   "Infiltration d’eau dans le module, le connecteur ou le mécanisme",
   "Calculateur ou moteur de toit ouvrant défectueux, après vérification des alimentations"
  ],
  "code": "F0031C",
  "difficulte": 3,
  "effacement": "Au K7, sauvegardez le rapport, puis effacez le défaut dans le calculateur de toit ouvrant. Coupez et remettez le contact, contrôlez d’abord la communication et l’alimentation, puis essayez le toit sans le forcer. Relisez le calculateur après l’essai. Si le défaut revient immédiatement, vérifiez fusible, alimentation et masse avant d’envisager le module ou le moteur.",
  "etapes": [
   {
    "detail": "Confirmez au K7 que F0031C est bien enregistré dans le calculateur de toit ouvrant et notez les autres défauts d’alimentation ou de communication.",
    "titre": "Confirmer le calculateur"
   },
   {
    "detail": "Consultez le schéma de la version, identifiez le fusible exact et contrôlez-le électriquement. Ne remplacez jamais un fusible par un calibre supérieur ; s’il recoupe, recherchez la cause.",
    "titre": "Contrôler le fusible"
   },
   {
    "detail": "Vérifiez la batterie, le connecteur du calculateur et la masse. Si l’accès impose de déposer une garniture près d’un airbag rideau, mettez le système hors tension selon la procédure Renault et ne touchez pas au circuit pyrotechnique.",
    "titre": "Contrôler alimentation et masse"
   },
   {
    "detail": "Si le K7 ne communique pas avec le module, vérifiez d’abord alimentation, masse et faisceau avant de suspecter le calculateur. Mesurez la tension au connecteur selon le schéma, idéalement pendant une commande.",
    "titre": "Vérifier au connecteur"
   },
   {
    "detail": "Une fois l’alimentation rétablie, essayez une initialisation ou un apprentissage uniquement selon la procédure de la version. Arrêtez si le toit force, claque ou se déplace de travers.",
    "titre": "Essayer le fonctionnement"
   }
  ],
  "gravite": "Rouler si le toit est fermé et verrouillé ; à vérifier rapidement. Si le toit est ouvert ou ne se verrouille pas, protégez l’habitacle et faites-le fermer sans forcer.",
  "outils": [
   "Valise K7 avec accès au calculateur de toit ouvrant",
   "Schéma électrique de la version",
   "Multimètre numérique",
   "Outils de dépose de garniture adaptés"
  ],
  "pieces": [
   "Fusible du calibre prévu : environ 1 à 5 €",
   "Connecteur ou réparation de faisceau : environ 5 à 80 €",
   "Moteur ou mécanisme de toit ouvrant : environ 150 à 500 € selon version",
   "Calculateur de toit ouvrant : environ 100 à 400 € selon disponibilité et configuration"
  ],
  "signification": "Le calculateur de toit ouvrant détecte un défaut sur son alimentation électrique. Le code ne permet pas à lui seul de distinguer fusible, câblage, masse, chute de tension ou calculateur défaillant.",
  "symptomes": [
   "Toit ouvrant sans réaction à la commande",
   "Fonctionnement intermittent ou arrêt en cours de déplacement",
   "Perte de communication avec le calculateur de toit",
   "Défaut apparu après une batterie faible, une intervention électrique ou une infiltration"
  ],
  "systeme": "Toit ouvrant — alimentation et calculateur de commande.",
  "temps_min": 60,
  "tests": [
   {
    "attendu": "Fusible conforme au schéma et alimentation présente des deux côtés lorsqu’elle est requise ; un fusible visuellement intact peut être coupé électriquement.",
    "nom": "Contrôle du fusible",
    "outil": "Multimètre et schéma électrique",
    "procedure": "Identifiez le fusible dans la documentation de la version, puis contrôlez sa continuité hors tension ou la tension de ses deux côtés dans les conditions prévues."
   },
   {
    "attendu": "Alimentation du module proche de la tension batterie et masse sans chute anormale pendant une commande. À titre pratique, une chute de masse inférieure à environ 0,2 V est généralement recherchée ; vérifiez la méthode dans la documentation.",
    "nom": "Alimentation et masse du module",
    "outil": "Multimètre",
    "procedure": "Mesurez au connecteur du calculateur pendant une commande, uniquement si l’accès est sûr et selon le schéma. Ne sondez aucune prise ni aucun fil d’airbag."
   },
   {
    "attendu": "Le K7 communique avec le calculateur et indique une alimentation ou un état cohérent ; sinon, les alimentations et masses doivent être validées avant de condamner le module.",
    "nom": "Communication au K7",
    "outil": "K7",
    "procedure": "Interrogez le calculateur de toit, lisez les paramètres et les défauts présents, puis vérifiez si les états changent lorsque la commande est actionnée."
   },
   {
    "attendu": "Après réparation et initialisation correcte, le toit se déplace régulièrement, s’arrête aux positions prévues et aucun défaut d’alimentation ne revient.",
    "nom": "Essai de fonctionnement",
    "outil": "Commande du toit et K7",
    "procedure": "Effectuez un cycle court sans obstacle, sans maintenir la commande si le mécanisme force, puis relisez le calculateur."
   }
  ],
  "titre": "Calculateur de toit ouvrant : défaut d’alimentation",
  "validation": [
   "Le calculateur de toit ouvrant communique normalement au K7.",
   "L’alimentation et la masse restent correctes pendant la commande.",
   "Le toit effectue un cycle régulier et se verrouille correctement.",
   "Le code F0031C ne revient pas présent après effacement et nouvel essai."
  ],
  "video_query": "Renault Mégane 3 Scenic 3 toit ouvrant calculateur défaut alimentation diagnostic"
 },
 "P0171": {
  "avertissement": "Si le moteur broute fortement ou si le voyant moteur clignote, arrêtez-vous : une combustion trop pauvre peut endommager le moteur ou le catalyseur.",
  "causes": [
   "Prise d’air après le débitmètre : durite fissurée, manchon ou joint d’admission",
   "Fuite de dépression ou de ventilation du carter",
   "Débitmètre encrassé ou défectueux",
   "Pression ou débit de carburant insuffisant",
   "Fuite d’échappement avant la sonde lambda amont",
   "Sonde lambda amont ou injecteur défectueux"
  ],
  "code": "P0171",
  "difficulte": 3,
  "effacement": "Avec le K7, relevez d’abord les codes et les données figées, puis effacez-les après réparation. Faites un trajet où le moteur atteint sa température normale, puis relisez les défauts présents et en attente. Un code permanent peut nécessiter plusieurs cycles de conduite et ne s’efface pas toujours immédiatement au lecteur.",
  "etapes": [
   {
    "detail": "Moteur arrêté, inspectez les conduits entre le débitmètre et le moteur, les petites durites et les raccords. Recherchez fissures, déboîtements et joints abîmés.",
    "titre": "Inspecter l’admission"
   },
   {
    "detail": "Contrôlez les corrections de richesse à chaud au ralenti puis vers 2 500 tr/min. Une correction positive persistante, souvent au-delà de +10 %, indique une tendance pauvre ; comparez aux données du véhicule.",
    "titre": "Lire les corrections"
   },
   {
    "detail": "Si aucune fuite n’est visible, faites un test fumigène basse pression du circuit d’admission et de dépression. Réparez toute fuite détectée.",
    "titre": "Rechercher une prise d’air"
   },
   {
    "detail": "Si les corrections restent élevées, faites mesurer la pression et le débit de carburant selon la procédure et les valeurs de la revue technique.",
    "titre": "Contrôler l’alimentation"
   },
   {
    "detail": "Nettoyez ou remplacez un composant seulement si le test le désigne. Effacez le défaut et vérifiez ensuite les corrections et le retour du code.",
    "titre": "Réparer et vérifier"
   }
  ],
  "gravite": "À vérifier rapidement",
  "outils": [
   "Lecteur OBD K7 avec données en direct",
   "Lampe et outils à main",
   "Machine à fumée automobile, si disponible",
   "Manomètre de carburant adapté au véhicule, si nécessaire"
  ],
  "pieces": [
   "Durite ou joint d’admission : environ 10 à 100 €",
   "Débitmètre : environ 50 à 250 €",
   "Sonde lambda : environ 50 à 200 €",
   "Pompe ou régulateur de carburant : environ 100 à 500 € selon véhicule"
  ],
  "signification": "Le calculateur détecte un mélange trop pauvre sur le banc 1 : trop d’air ou pas assez de carburant par rapport à la quantité calculée.",
  "symptomes": [
   "Voyant moteur allumé",
   "Ralenti irrégulier ou moteur qui hésite",
   "Perte de puissance ou à-coups",
   "Consommation parfois en hausse"
  ],
  "systeme": "Gestion moteur — mélange air/carburant",
  "temps_min": 60,
  "tests": [
   {
    "attendu": "À chaud, les corrections sont généralement proches de 0 % ; des valeurs durablement supérieures à environ +10 % orientent vers un mélange pauvre. Se référer aux données constructeur.",
    "nom": "Corrections de richesse",
    "outil": "Lecteur OBD K7",
    "procedure": "Moteur à température normale, relever STFT et LTFT au ralenti puis vers 2 500 tr/min."
   },
   {
    "attendu": "Aucune fumée ne doit s’échapper des durites, joints ou raccords d’admission.",
    "nom": "Recherche de fuite d’admission",
    "outil": "Machine à fumée automobile",
    "procedure": "Introduire de la fumée à basse pression dans l’admission moteur arrêté, selon la notice de l’appareil."
   },
   {
    "attendu": "Pression et débit conformes aux valeurs du véhicule ; il n’existe pas de valeur universelle, notamment entre injection indirecte et directe.",
    "nom": "Pression de carburant",
    "outil": "Manomètre adapté ou outil de diagnostic",
    "procedure": "Mesurer selon la procédure de la revue technique, dans les conditions prescrites."
   }
  ],
  "titre": "Mélange trop pauvre — banc 1",
  "validation": [
   "Le voyant ne revient pas après plusieurs trajets adaptés.",
   "Les corrections de richesse sont revenues dans une plage normale pour le véhicule.",
   "Le ralenti et les accélérations sont réguliers."
  ],
  "video_query": "diagnostic P0171 prise d'air débitmètre correction richesse français"
 },
 "P0300": {
  "avertissement": "Si le voyant moteur clignote, si le moteur tremble fortement ou perd beaucoup de puissance, arrêtez le moteur dès que possible et évitez de rouler : les ratés peuvent surchauffer et détruire le catalyseur.",
  "causes": [
   "Bougie usée, encrassée ou incorrecte",
   "Bobine d’allumage ou faisceau défectueux",
   "Injecteur encrassé ou défectueux",
   "Fuite d’air ou problème de pression de carburant",
   "Compression insuffisante, soupape ou problème mécanique",
   "Défaut de capteur ou de faisceau électrique"
  ],
  "code": "P0300",
  "difficulte": 3,
  "effacement": "Avec le K7, sauvegardez les défauts, les compteurs de ratés et les données figées avant effacement. Après réparation, effacez le code, vérifiez le moteur au ralenti et en essai routier prudent, puis relisez les défauts et compteurs de ratés.",
  "etapes": [
   {
    "detail": "Relevez les codes associés et les conditions d’apparition. Si le lecteur indique un cylindre précis, concentrez les contrôles sur celui-ci.",
    "titre": "Lire les données moteur"
   },
   {
    "detail": "Moteur froid et contact coupé, inspectez les connecteurs, bobines et puits de bougies. Recherchez humidité, huile, fissure ou corrosion.",
    "titre": "Inspecter l’allumage"
   },
   {
    "detail": "Déposez et examinez les bougies. Remplacez-les si elles sont usées, fissurées ou fortement encrassées, en respectant le type et le réglage prescrits.",
    "titre": "Contrôler les bougies"
   },
   {
    "detail": "Si un cylindre est identifié, permutez sa bobine avec celle d’un autre cylindre si la conception le permet. Vérifiez si le raté suit la bobine.",
    "titre": "Tester les bobines"
   },
   {
    "detail": "Si le raté ne suit pas la bobine, contrôlez l’injecteur et la pression de carburant selon la revue technique.",
    "titre": "Contrôler le carburant"
   },
   {
    "detail": "Si allumage et carburant sont corrects, faites mesurer la compression et recherchez un défaut mécanique avant de remplacer des pièces.",
    "titre": "Vérifier la mécanique"
   }
  ],
  "gravite": "À vérifier rapidement — arrêt immédiat si le voyant moteur clignote ou si le moteur broute fortement",
  "outils": [
   "Lecteur OBD K7 avec compteurs de ratés",
   "Clés à bougies et outils à main",
   "Multimètre pour contrôles électriques hors circuit pyrotechnique",
   "Compressiomètre, si nécessaire"
  ],
  "pieces": [
   "Bougie : environ 5 à 25 € l’unité",
   "Bobine d’allumage : environ 25 à 120 € l’unité",
   "Injecteur : environ 50 à 250 € l’unité, parfois davantage",
   "Joints ou faisceau : environ 10 à 150 €"
  ],
  "signification": "Le calculateur détecte des ratés de combustion aléatoires ou sur plusieurs cylindres.",
  "symptomes": [
   "Moteur qui tremble ou tourne irrégulièrement",
   "À-coups et manque de puissance",
   "Démarrage difficile",
   "Voyant moteur fixe ou clignotant",
   "Odeur de carburant imbrûlé possible"
  ],
  "systeme": "Gestion moteur — combustion et allumage",
  "temps_min": 60,
  "tests": [
   {
    "attendu": "Les compteurs ne doivent pas augmenter rapidement sur un cylindre. Le fonctionnement doit rester régulier ; les seuils de détection dépendent du véhicule.",
    "nom": "Compteurs de ratés",
    "outil": "Lecteur OBD K7",
    "procedure": "Consultez les compteurs par cylindre au ralenti puis, si le moteur le permet sans risque, à régime modéré."
   },
   {
    "attendu": "Si le défaut suit la bobine permutée, la bobine est fortement suspecte ; sinon, poursuivre le diagnostic.",
    "nom": "Permutation de bobine",
    "outil": "Outils à main et lecteur OBD",
    "procedure": "Sur un moteur ayant un cylindre identifié, permutez sa bobine avec une autre, effacez le code et observez où réapparaît le raté."
   },
   {
    "attendu": "Les compressions doivent être proches entre cylindres et dans la plage de la revue technique ; aucune valeur universelle ne convient à tous les moteurs.",
    "nom": "Compression moteur",
    "outil": "Compressiomètre",
    "procedure": "Effectuez le test selon la procédure du moteur, batterie suffisamment chargée et alimentation/allumage neutralisés conformément à la revue technique."
   }
  ],
  "titre": "Ratés d’allumage aléatoires ou multiples",
  "validation": [
   "Le moteur tourne régulièrement à froid et à chaud.",
   "Les compteurs de ratés ne progressent plus anormalement.",
   "Le voyant ne clignote pas et le code ne revient pas après essai routier."
  ],
  "video_query": "diagnostic P0300 ratés allumage tester bobine bougie français"
 },
 "P0420": {
  "avertissement": "Ne remplacez pas le catalyseur avant d’avoir éliminé les ratés d’allumage, les défauts de richesse et les fuites d’échappement. Un catalyseur peut être brûlant après le trajet.",
  "causes": [
   "Catalyseur vieillissant ou détérioré",
   "Ratés d’allumage ou mélange incorrect ayant endommagé le catalyseur",
   "Fuite d’échappement avant ou près d’une sonde lambda",
   "Sonde lambda amont ou aval lente ou défectueuse",
   "Consommation d’huile ou de liquide de refroidissement contaminant le catalyseur"
  ],
  "code": "P0420",
  "difficulte": 4,
  "effacement": "Au K7, sauvegardez les codes associés et les données figées. Effacez après réparation, puis roulez dans des conditions permettant au moniteur catalyseur de s’exécuter. Relisez les défauts présents et en attente ; le moniteur doit être indiqué comme terminé avant de conclure.",
  "etapes": [
   {
    "detail": "Recherchez d’abord les codes de ratés, de richesse et de sondes lambda. Réparez ces défauts avant d’évaluer le catalyseur.",
    "titre": "Traiter les défauts associés"
   },
   {
    "detail": "Moteur froid, inspectez les joints, soudures et tuyaux d’échappement en amont du catalyseur pour repérer fuite, suie ou bruit anormal.",
    "titre": "Inspecter l’échappement"
   },
   {
    "detail": "Avec le lecteur, vérifiez les signaux des sondes amont et aval moteur chaud. Leur comportement dépend du type de sonde et du véhicule.",
    "titre": "Comparer les sondes lambda"
   },
   {
    "detail": "Si les signaux semblent anormaux, testez les sondes, leur chauffage, leur faisceau et les fuites avant de les remplacer.",
    "titre": "Vérifier les sondes"
   },
   {
    "detail": "Ne remplacez le catalyseur que si les contrôles confirment sa faible efficacité et que les causes pouvant le détériorer sont éliminées.",
    "titre": "Remplacer si confirmé"
   }
  ],
  "gravite": "À vérifier rapidement — le véhicule peut souvent rouler si le moteur fonctionne normalement, mais le contrôle antipollution peut être refusé",
  "outils": [
   "Lecteur OBD K7 avec données en direct et état des moniteurs",
   "Lampe et outils à main",
   "Équipement de levage sécurisé, si inspection sous le véhicule",
   "Manuel de réparation du véhicule"
  ],
  "pieces": [
   "Sonde lambda : environ 50 à 200 €",
   "Joint ou élément de ligne d’échappement : environ 10 à 150 €",
   "Catalyseur adaptable : environ 200 à 1 000 € ou davantage selon le véhicule"
  ],
  "signification": "Le calculateur estime que l’efficacité du catalyseur du banc 1 est inférieure au seuil prévu.",
  "symptomes": [
   "Voyant moteur allumé",
   "Souvent aucun symptôme perceptible",
   "Échec possible au contrôle antipollution",
   "Perte de puissance ou bruit si le catalyseur est bouché ou l’échappement fuit"
  ],
  "systeme": "Échappement — antipollution et catalyseur",
  "temps_min": 90,
  "tests": [
   {
    "attendu": "Aucun code actif de raté, de mélange ou de sonde susceptible de fausser l’évaluation du catalyseur.",
    "nom": "Codes associés et corrections",
    "outil": "Lecteur OBD K7",
    "procedure": "Lire tous les codes, les corrections de richesse et les compteurs de ratés, moteur à température normale."
   },
   {
    "attendu": "Aucune fuite, fissure ou trace de suie ne doit apparaître en amont des sondes et du catalyseur.",
    "nom": "Fuite d’échappement",
    "outil": "Lampe ou machine à fumée adaptée",
    "procedure": "Inspecter à froid les raccords, joints et soudures ; utiliser une méthode de recherche de fuite adaptée si nécessaire."
   },
   {
    "attendu": "Sur un système classique à sondes étroites, la sonde aval est généralement moins fluctuante que l’amont lorsque le catalyseur fonctionne ; confirmer selon le type de système et les données constructeur.",
    "nom": "Activité des sondes",
    "outil": "Lecteur OBD avec graphique",
    "procedure": "Moteur chaud, tracer les signaux des sondes amont et aval dans des conditions de fonctionnement stables."
   }
  ],
  "titre": "Rendement du catalyseur insuffisant — banc 1",
  "validation": [
   "Aucune fuite d’échappement ni défaut moteur associé n’est présent.",
   "Le moniteur catalyseur s’exécute et indique un contrôle terminé.",
   "P0420 ne revient pas après plusieurs trajets adaptés."
  ],
  "video_query": "diagnostic P0420 vérifier catalyseur sondes lambda fuite échappement français"
 },
 "P0128": {
  "avertissement": "N’ouvrez jamais le bouchon du circuit de refroidissement à chaud. Gardez les mains et vêtements loin des courroies et du ventilateur, qui peut démarrer automatiquement.",
  "causes": [
   "Thermostat bloqué ouvert ou qui ferme mal",
   "Niveau de liquide de refroidissement bas",
   "Sonde de température du liquide ou connecteur défectueux",
   "Ventilateur commandé en permanence ou défaut de commande",
   "Conditions de froid extrême ou trajet trop court ayant empêché la montée en température"
  ],
  "code": "P0128",
  "difficulte": 2,
  "effacement": "Avec le K7, notez les codes et la température moteur avant effacement. Après réparation, effacez le code, laissez le moteur atteindre sa température normale en surveillant la donnée de température, puis relisez les défauts après un trajet suffisamment long.",
  "etapes": [
   {
    "detail": "Moteur froid, vérifiez le niveau dans le vase d’expansion et recherchez une fuite visible. Complétez uniquement avec le liquide adapté si nécessaire.",
    "titre": "Contrôler le niveau"
   },
   {
    "detail": "Comparez la température affichée par le lecteur avant démarrage à la température ambiante. Une valeur manifestement incohérente oriente vers la sonde ou son circuit.",
    "titre": "Vérifier la sonde"
   },
   {
    "detail": "Suivez la montée en température au lecteur durant un trajet ou un réchauffement surveillé. Un moteur qui chauffe très lentement peut avoir un thermostat ouvert.",
    "titre": "Observer la chauffe"
   },
   {
    "detail": "Si le niveau et la mesure sont plausibles mais que le moteur reste trop froid, vérifiez le thermostat et son montage selon la revue technique.",
    "titre": "Contrôler le thermostat"
   },
   {
    "detail": "Après toute réparation du circuit, rétablissez le niveau et purgez selon la procédure du véhicule avant l’essai.",
    "titre": "Purger et vérifier"
   }
  ],
  "gravite": "À vérifier rapidement",
  "outils": [
   "Lecteur OBD K7 avec température du liquide",
   "Lampe",
   "Outils à main",
   "Liquide de refroidissement conforme au véhicule"
  ],
  "pieces": [
   "Thermostat ou boîtier de thermostat : environ 20 à 150 €",
   "Sonde de température : environ 10 à 60 €",
   "Liquide de refroidissement : environ 10 à 30 €"
  ],
  "signification": "Le moteur n’a pas atteint la température de fonctionnement attendue dans le délai prévu par le calculateur.",
  "symptomes": [
   "Voyant moteur allumé",
   "Chauffage d’habitacle faible ou lent",
   "Température moteur qui monte lentement ou reste basse",
   "Consommation parfois supérieure à la normale"
  ],
  "systeme": "Refroidissement moteur et mesure de température",
  "temps_min": 60,
  "tests": [
   {
    "attendu": "À froid, la température affichée doit être proche de la température ambiante, à quelques degrés près selon les conditions.",
    "nom": "Température moteur à froid",
    "outil": "Lecteur OBD K7 et thermomètre ambiant",
    "procedure": "Après plusieurs heures d’arrêt, comparez la température moteur lue au diagnostic à la température ambiante."
   },
   {
    "attendu": "La température doit augmenter progressivement puis se stabiliser dans la plage normale du véhicule, souvent autour de 85 à 105 °C ; vérifier la documentation du modèle.",
    "nom": "Montée en température",
    "outil": "Lecteur OBD K7",
    "procedure": "Suivez la température depuis le démarrage jusqu’à la stabilisation, sans approcher les mains du ventilateur."
   },
   {
    "attendu": "Niveau entre les repères à froid et aucune fuite visible.",
    "nom": "Niveau et fuite",
    "outil": "Inspection visuelle",
    "procedure": "Moteur complètement froid, contrôlez le vase d’expansion, les durites et les traces de liquide."
   }
  ],
  "titre": "Température moteur trop basse",
  "validation": [
   "Le niveau de liquide reste stable et aucune fuite n’est visible.",
   "La température monte et se stabilise dans la plage prévue pour le véhicule.",
   "Le code ne revient pas après un cycle de conduite complet."
  ],
  "video_query": "diagnostic P0128 thermostat bloqué ouvert température moteur français"
 },
 "P0455": {
  "avertissement": "Les vapeurs de carburant sont inflammables. Travaillez dans un endroit ventilé, loin de toute flamme ou étincelle ; ne mettez jamais le circuit EVAP sous pression avec de l’air comprimé non régulé.",
  "causes": [
   "Bouchon de carburant absent, mal serré ou joint abîmé",
   "Durite EVAP déboîtée, fendue ou perforée",
   "Canister de charbon fissuré ou endommagé",
   "Valve de mise à l’air ou électrovanne de purge défectueuse",
   "Goulotte ou raccord de remplissage endommagé"
  ],
  "code": "P0455",
  "difficulte": 2,
  "effacement": "Au K7, relevez le code et les données figées, puis effacez après avoir réparé la fuite. Le moniteur EVAP ne s’exécute pas toujours à chaque trajet : roulez selon les conditions indiquées par le véhicule, puis relisez les défauts présents et en attente.",
  "etapes": [
   {
    "detail": "Vérifiez que le bouchon est présent, correctement serré et que son joint n’est ni fendu ni déformé.",
    "titre": "Vérifier le bouchon"
   },
   {
    "detail": "Inspectez la goulotte, les durites et raccords visibles du système EVAP. Recherchez déboîtement, fissure ou dommage.",
    "titre": "Inspecter les conduites"
   },
   {
    "detail": "Si la fuite n’est pas visible, faites un test fumigène EVAP avec un appareil adapté et une pression limitée selon sa notice.",
    "titre": "Localiser la fuite"
   },
   {
    "detail": "Contrôlez la valve de purge et la mise à l’air selon la procédure du véhicule, sans remplacer une électrovanne sur le seul code.",
    "titre": "Tester les valves"
   },
   {
    "detail": "Remplacez ou réparez uniquement l’élément qui fuit, puis effacez le défaut et laissez le moniteur EVAP se relancer.",
    "titre": "Réparer et contrôler"
   }
  ],
  "gravite": "À vérifier rapidement — généralement le véhicule peut rouler si le moteur fonctionne normalement",
  "outils": [
   "Lecteur OBD K7",
   "Lampe et outils à main",
   "Machine à fumée EVAP adaptée, si disponible"
  ],
  "pieces": [
   "Bouchon de carburant : environ 10 à 40 €",
   "Durite EVAP : environ 10 à 80 €",
   "Électrovanne de purge ou mise à l’air : environ 20 à 120 €",
   "Canister : environ 80 à 300 €"
  ],
  "signification": "Le calculateur a détecté une fuite importante dans le circuit de récupération des vapeurs de carburant.",
  "symptomes": [
   "Voyant moteur allumé",
   "Souvent aucun symptôme de conduite",
   "Odeur d’essence possible",
   "Échec possible au contrôle antipollution"
  ],
  "systeme": "Antipollution — récupération des vapeurs de carburant EVAP",
  "temps_min": 45,
  "tests": [
   {
    "attendu": "Bouchon présent, correctement serré, joint souple et sans fissure.",
    "nom": "Bouchon et joint",
    "outil": "Inspection visuelle",
    "procedure": "Retirez le bouchon, examinez son joint et vérifiez la portée de la goulotte, puis remettez-le en place correctement."
   },
   {
    "attendu": "La fumée ne doit s’échapper d’aucune durite, raccord, canister ou goulotte.",
    "nom": "Test fumigène EVAP",
    "outil": "Machine à fumée EVAP",
    "procedure": "Effectuez le test selon la notice de l’appareil et la procédure du véhicule, à basse pression."
   },
   {
    "attendu": "La valve de purge doit répondre à sa commande et ne pas laisser passer anormalement les vapeurs lorsqu’elle est fermée, selon la procédure du modèle.",
    "nom": "Commande de purge",
    "outil": "Lecteur OBD avec test actionneur ou pompe manuelle adaptée",
    "procedure": "Commandez la valve avec l’outil si possible, ou contrôlez son étanchéité selon la revue technique."
   }
  ],
  "titre": "Fuite importante du circuit EVAP",
  "validation": [
   "La fuite a été localisée et réparée.",
   "Aucune odeur de carburant ni fuite de vapeur n’est constatée.",
   "Le moniteur EVAP termine son contrôle sans que P0455 revienne."
  ],
  "video_query": "diagnostic P0455 fuite EVAP test fumigène bouchon essence français"
 },
 "P0101": {
  "avertissement": "Un débitmètre mal branché ou une grosse fuite d’admission peut provoquer calage et perte de puissance. Ne nettoyez jamais l’élément sensible avec un chiffon ou un nettoyant frein.",
  "causes": [
   "Filtre à air obstrué ou mal monté",
   "Fuite ou déboîtement du conduit entre débitmètre et moteur",
   "Débitmètre encrassé, endommagé ou incompatible",
   "Connecteur ou faisceau du débitmètre défectueux",
   "Fuite de dépression ou défaut mécanique modifiant le débit d’air"
  ],
  "code": "P0101",
  "difficulte": 3,
  "effacement": "Avec le K7, sauvegardez les codes et données de débit d’air avant effacement. Après réparation, effacez, effectuez un essai dans plusieurs régimes sans accélérations dangereuses, puis relisez les codes et les données en direct.",
  "etapes": [
   {
    "detail": "Moteur arrêté, vérifiez le filtre à air, son boîtier et le conduit d’admission jusqu’au moteur. Recherchez saleté, fissure ou collier desserré.",
    "titre": "Inspecter le circuit d’air"
   },
   {
    "detail": "Vérifiez que le connecteur du débitmètre est verrouillé et que les fils ne sont ni coupés ni corrodés.",
    "titre": "Vérifier le connecteur"
   },
   {
    "detail": "Comparez la valeur du débitmètre au ralenti et à régime modéré aux données attendues pour la cylindrée et le moteur concernés.",
    "titre": "Lire le débit d’air"
   },
   {
    "detail": "Si un nettoyage est justifié, utilisez uniquement un produit explicitement conçu pour débitmètre et laissez sécher complètement.",
    "titre": "Nettoyer avec précaution"
   },
   {
    "detail": "Remplacez le débitmètre uniquement si alimentation, faisceau, admission et valeur mesurée confirment sa défaillance.",
    "titre": "Réparer et valider"
   }
  ],
  "gravite": "À vérifier rapidement",
  "outils": [
   "Lecteur OBD K7 avec données en direct",
   "Lampe et outils à main",
   "Nettoyant spécifique pour débitmètre, si le nettoyage est pertinent",
   "Multimètre pour le faisceau, hors circuit pyrotechnique"
  ],
  "pieces": [
   "Filtre à air : environ 10 à 40 €",
   "Conduit ou manchon d’admission : environ 15 à 120 €",
   "Débitmètre : environ 50 à 250 €"
  ],
  "signification": "Le signal du débitmètre d’air est incohérent avec les conditions de fonctionnement attendues par le calculateur.",
  "symptomes": [
   "Voyant moteur allumé",
   "Perte de puissance ou accélération irrégulière",
   "Ralenti instable ou calage possible",
   "Consommation anormale"
  ],
  "systeme": "Admission d’air et gestion moteur",
  "temps_min": 45,
  "tests": [
   {
    "attendu": "Filtre propre et correctement placé ; conduit sans fissure, déboîtement ni obstruction.",
    "nom": "Inspection admission",
    "outil": "Lampe et inspection visuelle",
    "procedure": "Moteur arrêté, inspectez le filtre, son boîtier et tout le conduit après le débitmètre."
   },
   {
    "attendu": "La valeur doit évoluer régulièrement avec le régime et être cohérente avec le moteur. À titre indicatif seulement, un moteur essence peut afficher environ 1 g/s par litre de cylindrée au ralenti ; comparer à la documentation du véhicule.",
    "nom": "Débit d’air en direct",
    "outil": "Lecteur OBD K7",
    "procedure": "Relevez le débit d’air au ralenti stabilisé puis à régime modéré et contrôlez l’absence de coupures ou de valeurs incohérentes."
   },
   {
    "attendu": "Alimentation, masse et continuité conformes au schéma électrique du véhicule ; aucune valeur de broche n’est universelle.",
    "nom": "Faisceau du débitmètre",
    "outil": "Multimètre et schéma électrique",
    "procedure": "Contact coupé pour les contrôles de résistance, puis mesure des alimentations selon le schéma et la procédure du constructeur."
   }
  ],
  "titre": "Plage ou performance du débitmètre incohérente",
  "validation": [
   "Le conduit d’admission est étanche et correctement assemblé.",
   "La valeur de débit d’air évolue régulièrement et reste cohérente.",
   "P0101 ne revient pas après un essai routier et une relecture."
  ],
  "video_query": "diagnostic P0101 débitmètre MAF vérifier admission français"
 },
 "P0113": {
  "avertissement": "Coupez le contact avant de débrancher le capteur. Ne tirez pas sur les fils et évitez tout court-circuit des broches du connecteur.",
  "causes": [
   "Connecteur du capteur de température d’air débranché ou mal verrouillé",
   "Fil de signal coupé ou en court-circuit vers une tension",
   "Capteur de température d’air défectueux",
   "Capteur intégré au débitmètre défectueux",
   "Calculateur moteur ou référence de masse défectueux, plus rarement"
  ],
  "code": "P0113",
  "difficulte": 2,
  "effacement": "Au K7, relevez la température d’air indiquée et les codes associés. Après réparation, effacez le défaut, mettez le contact puis relisez la donnée à froid ; vérifiez de nouveau après un trajet et recherchez les codes en attente.",
  "etapes": [
   {
    "detail": "Contact coupé, localisez le capteur, souvent placé dans l’admission ou intégré au débitmètre. Vérifiez que le connecteur est bien en place.",
    "titre": "Localiser et inspecter"
   },
   {
    "detail": "Examinez le connecteur et le faisceau : broche repoussée, oxydation, fil frotté ou réparation antérieure défectueuse.",
    "titre": "Contrôler le faisceau"
   },
   {
    "detail": "À froid, comparez la température d’air affichée avec celle de l’ambiance. Une valeur très froide, souvent autour de -40 °C, évoque fréquemment un circuit ouvert, sans être une règle universelle.",
    "titre": "Comparer la température"
   },
   {
    "detail": "Contrôlez le capteur et ses fils selon le schéma électrique et la courbe de résistance du véhicule ; ne remplacez pas le débitmètre entier si le capteur est disponible séparément.",
    "titre": "Tester le capteur"
   },
   {
    "detail": "Réparez le fil ou remplacez le capteur confirmé défectueux, puis vérifiez que la valeur redevient cohérente.",
    "titre": "Réparer et vérifier"
   }
  ],
  "gravite": "À vérifier rapidement",
  "outils": [
   "Lecteur OBD K7 avec données de température",
   "Multimètre",
   "Schéma électrique du véhicule",
   "Outils à main"
  ],
  "pieces": [
   "Capteur de température d’air : environ 10 à 60 €",
   "Débitmètre complet si capteur intégré : environ 50 à 250 €",
   "Connecteur ou réparation de faisceau : environ 10 à 80 €"
  ],
  "signification": "Le calculateur reçoit une tension trop élevée du circuit de température d’air admis. Cela correspond souvent à un fil ouvert ou à un capteur débranché.",
  "symptomes": [
   "Voyant moteur allumé",
   "Démarrage ou ralenti parfois irrégulier",
   "Consommation ou réponse moteur modifiée",
   "Souvent aucun symptôme évident"
  ],
  "systeme": "Admission d’air — capteur de température d’air",
  "temps_min": 40,
  "tests": [
   {
    "attendu": "À froid, la température affichée doit être proche de l’air ambiant. Une valeur proche de -40 °C est souvent révélatrice d’un circuit ouvert, selon le véhicule.",
    "nom": "Température d’air à froid",
    "outil": "Lecteur OBD K7 et thermomètre",
    "procedure": "Après plusieurs heures d’arrêt, mettez le contact sans démarrer et comparez la température d’air affichée à l’ambiance."
   },
   {
    "attendu": "Connecteur verrouillé, broches intactes et faisceau sans coupure ni corrosion.",
    "nom": "Inspection électrique",
    "outil": "Lampe et inspection visuelle",
    "procedure": "Contact coupé, débranchez le connecteur et inspectez ses broches et les premiers centimètres de faisceau."
   },
   {
    "attendu": "Résistance ou tension conforme à la courbe du capteur et au schéma du véhicule ; aucune valeur universelle n’est applicable.",
    "nom": "Mesure du capteur",
    "outil": "Multimètre",
    "procedure": "Capteur débranché et contact coupé, mesurez selon la revue technique et comparez à la température réelle."
   }
  ],
  "titre": "Signal de température d’air trop élevé",
  "validation": [
   "À froid, la température affichée est proche de l’ambiante.",
   "La valeur évolue progressivement quand l’air d’admission se réchauffe.",
   "Le code ne revient pas après effacement et essai."
  ],
  "video_query": "diagnostic P0113 capteur température air admission circuit ouvert français"
 },
 "P0135": {
  "avertissement": "La sonde et l’échappement peuvent être extrêmement chauds. Pour une mesure de résistance, coupez le contact et débranchez le capteur ; ne mesurez jamais une résistance sur un circuit alimenté.",
  "causes": [
   "Fusible ou alimentation du chauffage de sonde défectueux",
   "Faisceau ou connecteur de sonde endommagé",
   "Élément chauffant de la sonde lambda amont coupé",
   "Mauvaise masse ou relais de chauffage défectueux",
   "Calculateur moteur défectueux, rarement"
  ],
  "code": "P0135",
  "difficulte": 3,
  "effacement": "Au K7, sauvegardez le code et les défauts associés. Après réparation, effacez, faites chauffer le moteur et relisez les défauts présents et en attente. Le contrôle du chauffage peut nécessiter un démarrage à froid pour être exécuté.",
  "etapes": [
   {
    "detail": "Identifiez la sonde 1 du banc 1 : sonde amont, avant le catalyseur. Consultez le schéma du véhicule pour éviter de confondre les connecteurs.",
    "titre": "Identifier la bonne sonde"
   },
   {
    "detail": "À échappement froid, inspectez le faisceau près de la ligne : fil fondu, frotté, pincé ou connecteur oxydé.",
    "titre": "Inspecter le faisceau"
   },
   {
    "detail": "Vérifiez le fusible et l’alimentation du chauffage selon le schéma électrique. Les circuits varient selon les véhicules.",
    "titre": "Contrôler l’alimentation"
   },
   {
    "detail": "Contact coupé et sonde débranchée, mesurez la résistance de l’élément chauffant et comparez à la valeur de la revue technique.",
    "titre": "Tester l’élément chauffant"
   },
   {
    "detail": "Réparez le circuit ou remplacez la sonde seulement si le défaut est confirmé, puis contrôlez le fonctionnement à froid.",
    "titre": "Réparer et vérifier"
   }
  ],
  "gravite": "À vérifier rapidement — le véhicule peut souvent rouler, mais les émissions et le fonctionnement à froid peuvent être affectés",
  "outils": [
   "Lecteur OBD K7",
   "Multimètre",
   "Schéma électrique du véhicule",
   "Clés à sonde lambda et outils à main"
  ],
  "pieces": [
   "Sonde lambda amont : environ 50 à 200 €",
   "Fusible ou réparation de connecteur : environ 2 à 80 €",
   "Réparation de faisceau : environ 20 à 150 €"
  ],
  "signification": "Le circuit de chauffage de la sonde lambda amont du banc 1 présente un défaut électrique.",
  "symptomes": [
   "Voyant moteur allumé",
   "Surconsommation possible à froid",
   "Émissions plus élevées au démarrage",
   "Souvent aucun symptôme une fois le moteur chaud"
  ],
  "systeme": "Antipollution — chauffage de la sonde lambda amont",
  "temps_min": 60,
  "tests": [
   {
    "attendu": "Fusible intact et alimentation conforme au schéma électrique du véhicule ; souvent proche de la tension batterie lorsque le circuit est commandé, selon la stratégie utilisée.",
    "nom": "Alimentation du chauffage",
    "outil": "Multimètre et schéma électrique",
    "procedure": "Contrôlez le fusible puis l’alimentation au connecteur selon le schéma et les conditions de commande prescrites."
   },
   {
    "attendu": "Résistance dans la plage indiquée pour la sonde concernée ; il n’existe pas de valeur universelle.",
    "nom": "Résistance de chauffage",
    "outil": "Multimètre",
    "procedure": "Contact coupé, sonde débranchée et suffisamment froide, mesurez entre les broches de chauffage identifiées sur le schéma."
   },
   {
    "attendu": "Aucune coupure, corrosion ou court-circuit visible ; continuité et masse conformes au schéma.",
    "nom": "Faisceau de sonde",
    "outil": "Multimètre et inspection visuelle",
    "procedure": "Inspectez la ligne à froid puis contrôlez la continuité des fils uniquement selon le schéma électrique."
   }
  ],
  "titre": "Défaut de chauffage de la sonde lambda amont",
  "validation": [
   "L’alimentation et le chauffage de la sonde sont conformes aux spécifications du véhicule.",
   "Le moniteur de chauffage s’exécute sans nouveau défaut.",
   "P0135 ne revient pas après un démarrage à froid et une relecture."
  ],
  "video_query": "diagnostic P0135 chauffage sonde lambda tester résistance français"
 },
 "U0100": {
  "avertissement": "Un défaut de communication peut toucher plusieurs calculateurs. N’effectuez pas de mesures au hasard sur le réseau : utilisez le schéma du véhicule. Ne sondez jamais les circuits d’airbag ou de prétensionneur avec un multimètre.",
  "causes": [
   "Batterie faible ou tension instable",
   "Fusible, alimentation ou masse du calculateur moteur défectueux",
   "Connecteur ou faisceau du réseau CAN endommagé",
   "Un autre calculateur perturbe ou bloque le réseau",
   "Calculateur moteur défectueux, seulement après vérification complète"
  ],
  "code": "U0100",
  "difficulte": 4,
  "effacement": "Au K7, lisez et sauvegardez les défauts de tous les calculateurs accessibles avant effacement. Après réparation, effacez les défauts de communication, coupez puis remettez le contact et relisez tous les calculateurs. Vérifiez qu’ils restent joignables et qu’aucun U0100 ne revient.",
  "etapes": [
   {
    "detail": "Notez si le véhicule démarre et quels calculateurs répondent. Lisez tous les codes avant d’effacer quoi que ce soit.",
    "titre": "Cartographier les défauts"
   },
   {
    "detail": "Contrôlez l’état et le serrage des bornes de batterie. Faites tester la batterie si elle est faible ou ancienne.",
    "titre": "Vérifier la batterie"
   },
   {
    "detail": "À l’aide du schéma, contrôlez les fusibles, alimentations et masses du calculateur moteur. Une alimentation manquante peut imiter un calculateur en panne.",
    "titre": "Contrôler les alimentations"
   },
   {
    "detail": "Inspectez les connecteurs et parties accessibles du réseau pour humidité, corrosion, frottement ou réparation antérieure.",
    "titre": "Inspecter le réseau"
   },
   {
    "detail": "Si nécessaire, faites tester le réseau CAN selon le schéma et la procédure du véhicule. Une valeur proche de 60 ohms est courante sur certains réseaux, mais la topologie peut varier.",
    "titre": "Tester le CAN"
   },
   {
    "detail": "Ne remplacez un calculateur qu’après confirmation de ses alimentations, masses, connecteurs et du réseau par un diagnostic adapté.",
    "titre": "Confirmer avant remplacement"
   }
  ],
  "gravite": "À vérifier rapidement — arrêt immédiat si le moteur cale, si des fonctions essentielles sont perdues ou si le véhicule ne répond plus normalement",
  "outils": [
   "Lecteur OBD K7 capable d’interroger plusieurs calculateurs",
   "Multimètre",
   "Chargeur ou testeur de batterie",
   "Schéma électrique spécifique au véhicule"
  ],
  "pieces": [
   "Batterie : environ 80 à 250 €",
   "Fusible, connecteur ou réparation de faisceau : environ 5 à 150 €",
   "Calculateur moteur : coût très variable, souvent plusieurs centaines d’euros, hors programmation"
  ],
  "signification": "Un ou plusieurs calculateurs ont perdu la communication avec le calculateur moteur PCM/ECM sur le réseau du véhicule.",
  "symptomes": [
   "Démarrage impossible ou intermittent",
   "Voyants multiples au tableau de bord",
   "Perte de communication avec plusieurs calculateurs",
   "Calage ou fonctionnement en mode dégradé possible"
  ],
  "systeme": "Réseau de communication véhicule — CAN et calculateur moteur",
  "temps_min": 90,
  "tests": [
   {
    "attendu": "Batterie reposée généralement autour de 12,4 à 12,7 V ; une valeur nettement inférieure impose un test de charge et de recharge.",
    "nom": "Tension de batterie",
    "outil": "Multimètre ou testeur de batterie",
    "procedure": "Mesurez aux bornes après repos, puis faites un test de batterie adapté si la tension est basse ou si le démarreur peine."
   },
   {
    "attendu": "Alimentations et masses conformes au schéma du constructeur, sans chute de tension anormale sous charge.",
    "nom": "Alimentation du calculateur",
    "outil": "Multimètre et schéma électrique",
    "procedure": "Contrôlez les fusibles, alimentations et masses du calculateur dans les conditions prescrites, sans débrancher des circuits au hasard."
   },
   {
    "attendu": "Sur de nombreux réseaux CAN classiques, environ 60 ohms entre les deux lignes, véhicule hors tension ; la valeur et la méthode dépendent de l’architecture.",
    "nom": "Résistance du réseau CAN",
    "outil": "Multimètre et schéma électrique",
    "procedure": "Contact coupé, suivez la procédure constructeur pour mettre le réseau hors tension puis mesurer aux broches prévues. Ne faites pas ce test sans identifier le réseau."
   }
  ],
  "titre": "Perte de communication avec le calculateur moteur",
  "validation": [
   "Le K7 communique de façon stable avec le calculateur moteur et les autres calculateurs concernés.",
   "Le démarrage et les fonctions du véhicule sont normaux.",
   "Aucun U0100 présent ou en attente ne revient après plusieurs cycles de contact."
  ],
  "video_query": "diagnostic U0100 perte communication calculateur moteur CAN français"
 },
 "P0562": {
  "avertissement": "Si le moteur cale, si le voyant de charge s’allume ou si plusieurs équipements électriques s’arrêtent, évitez de rouler : le véhicule peut tomber en panne sans redémarrer. Une batterie peut fournir un courant très élevé ; évitez tout court-circuit.",
  "causes": [
   "Batterie déchargée, usée ou mauvaise connexion aux bornes",
   "Alternateur ou régulateur de charge défectueux",
   "Courroie d’accessoires détendue, usée ou rompue",
   "Câble de charge ou masse moteur défectueux",
   "Consommation électrique anormale à l’arrêt",
   "Gestion de charge pilotée ou mesure de tension défaillante"
  ],
  "code": "P0562",
  "difficulte": 3,
  "effacement": "Au K7, notez les codes et la tension affichée avant effacement. Après réparation de la cause, effacez le code, contrôlez la tension moteur arrêté puis en marche, et relisez les défauts après un trajet ou un nouveau démarrage.",
  "etapes": [
   {
    "detail": "Contact coupé, inspectez les bornes, les cosses et les masses accessibles. Recherchez desserrage, corrosion ou câble endommagé.",
    "titre": "Inspecter les connexions"
   },
   {
    "detail": "Mesurez la tension de la batterie au repos et faites-la tester si elle est faible, ancienne ou incapable de maintenir la charge.",
    "titre": "Tester la batterie"
   },
   {
    "detail": "Inspectez la courroie d’accessoires moteur arrêté. Ne mettez jamais les mains près d’une courroie lorsque le moteur tourne.",
    "titre": "Vérifier la courroie"
   },
   {
    "detail": "Mesurez la tension moteur en marche et comparez aux spécifications. Les systèmes de charge pilotée peuvent faire varier la tension selon la charge et le véhicule.",
    "titre": "Contrôler la charge"
   },
   {
    "detail": "Si la charge est insuffisante, contrôlez l’alternateur, le régulateur, les câbles et les masses avant de remplacer une pièce.",
    "titre": "Localiser la panne"
   }
  ],
  "gravite": "À vérifier rapidement — arrêt immédiat si le moteur cale, si le voyant de charge reste allumé ou si les équipements électriques faiblissent",
  "outils": [
   "Multimètre",
   "Testeur de batterie",
   "Lecteur OBD K7 avec tension en direct",
   "Outils à main"
  ],
  "pieces": [
   "Batterie : environ 80 à 250 €",
   "Alternateur : environ 150 à 600 €",
   "Courroie d’accessoires : environ 15 à 80 €",
   "Câble ou cosse de batterie : environ 5 à 80 €"
  ],
  "signification": "Le calculateur a détecté une tension d’alimentation du véhicule trop basse.",
  "symptomes": [
   "Démarrage lent ou impossible",
   "Voyant de batterie ou de charge allumé",
   "Éclairage faible ou équipements qui se réinitialisent",
   "Calage ou défauts électroniques multiples"
  ],
  "systeme": "Alimentation électrique et système de charge",
  "temps_min": 60,
  "tests": [
   {
    "attendu": "Après repos, environ 12,4 à 12,7 V correspond généralement à une batterie bien chargée ; sous environ 12,2 V, la batterie doit être rechargée et testée.",
    "nom": "Tension batterie au repos",
    "outil": "Multimètre",
    "procedure": "Contact coupé, mesurez directement aux bornes après plusieurs heures de repos si possible."
   },
   {
    "attendu": "Souvent environ 13,5 à 14,8 V sur un système conventionnel ; la charge pilotée peut sortir de cette plage à certains moments. Vérifier la documentation du véhicule.",
    "nom": "Tension moteur en marche",
    "outil": "Multimètre",
    "procedure": "Mesurez aux bornes au ralenti puis avec consommateurs électriques, sans approcher les mains des organes mobiles."
   },
   {
    "attendu": "La batterie doit réussir le test de capacité ou de démarrage selon sa technologie et les caractéristiques inscrites sur l’étiquette.",
    "nom": "État de la batterie",
    "outil": "Testeur de batterie",
    "procedure": "Effectuez un test de conductance ou de charge selon les instructions du testeur et les caractéristiques de la batterie."
   }
  ],
  "titre": "Tension système trop basse",
  "validation": [
   "La batterie est correctement chargée et ses connexions sont propres et serrées.",
   "Le système de charge fonctionne conformément à la stratégie du véhicule.",
   "Le démarrage est normal et P0562 ne revient pas après relecture."
  ],
  "video_query": "diagnostic P0562 tension basse tester batterie alternateur français"
 },
 "P0011": {
  "avertissement": "Arrêter le moteur si le voyant rouge de pression d’huile reste allumé ou si le moteur claque fortement. Vérifier le niveau et la qualité d’huile avant de remplacer des pièces.",
  "causes": [
   "Niveau d’huile trop bas, huile dégradée ou viscosité non conforme",
   "Électrovanne de commande du déphaseur (VVT) encrassée ou défectueuse",
   "Connecteur ou faisceau de l’électrovanne VVT endommagé",
   "Déphaseur d’arbre à cames grippé ou usé",
   "Distribution décalée ou chaîne détendue"
  ],
  "code": "P0011",
  "difficulte": 3,
  "effacement": "Avec le K7, relever d’abord les données figées, puis effacer le défaut dans le calculateur moteur après réparation. Effectuer un essai routier, laisser le moteur atteindre sa température normale et relire les défauts présents et en attente. Un code permanent peut nécessiter la réussite du cycle de surveillance avant de disparaître.",
  "etapes": [
   {
    "detail": "Lire les défauts et les données figées avec le K7. Noter les conditions d’apparition et vérifier s’il existe d’autres défauts de calage ou de pression d’huile.",
    "titre": "Lire les défauts"
   },
   {
    "detail": "Contrôler le niveau sur sol plat, l’état de l’huile et la conformité de sa viscosité aux préconisations du véhicule. Corriger le niveau ou faire la vidange si l’huile est très dégradée.",
    "titre": "Contrôler l’huile"
   },
   {
    "detail": "Inspecter la prise et le faisceau de l’électrovanne VVT. Rechercher huile dans la prise, broches repoussées, corrosion ou fil coupé.",
    "titre": "Inspecter le faisceau"
   },
   {
    "detail": "Déposer et examiner l’électrovanne selon la procédure du véhicule. Nettoyer seulement si la revue technique l’autorise; remplacer si le filtre est colmaté ou si le test de commande échoue.",
    "titre": "Vérifier l’électrovanne"
   },
   {
    "detail": "Si le défaut revient, contrôler la pression d’huile et comparer les angles d’arbre à cames demandés et mesurés. Faire contrôler la distribution si les angles restent incohérents.",
    "titre": "Contrôler le calage"
   }
  ],
  "gravite": "À vérifier rapidement",
  "outils": [
   "K7 ou lecteur OBD avec données moteur en direct",
   "Jauge et lampe d’inspection",
   "Multimètre pour le faisceau, selon le schéma électrique",
   "Outils de dépose adaptés au véhicule"
  ],
  "pieces": [
   "Huile et filtre conformes : environ 40 à 120 €",
   "Électrovanne VVT : environ 40 à 180 €",
   "Déphaseur d’arbre à cames : environ 150 à 500 €",
   "Kit de distribution : environ 200 à 700 € selon moteur"
  ],
  "signification": "Le calculateur détecte un calage d’arbre à cames d’admission trop avancé ou qui ne correspond pas à la commande, généralement sur la rangée 1. La définition exacte dépend du moteur.",
  "symptomes": [
   "Voyant moteur allumé",
   "Ralenti irrégulier ou démarrage difficile",
   "Perte de puissance ou accélération moins franche",
   "Consommation en hausse",
   "Bruit de distribution possible au démarrage"
  ],
  "systeme": "Moteur — distribution variable et lubrification",
  "temps_min": 90,
  "tests": [
   {
    "attendu": "Niveau entre les repères de jauge et huile correspondant à la spécification du constructeur; ne pas dépasser le maximum.",
    "nom": "Niveau et état d’huile",
    "outil": "Jauge et inspection visuelle",
    "procedure": "Véhicule à plat, moteur arrêté depuis quelques minutes selon la notice. Lire le niveau et examiner l’huile sur la jauge."
   },
   {
    "attendu": "À chaud, l’angle réel doit suivre l’angle demandé dans les tolérances du moteur; une différence persistante ou un angle bloqué est anormal. Les seuils exacts sont à vérifier dans la documentation constructeur.",
    "nom": "Suivi de l’angle VVT",
    "outil": "K7 avec données moteur en direct",
    "procedure": "Moteur chaud, comparer l’angle d’arbre à cames demandé et mesuré au ralenti puis lors d’une légère variation de régime, selon la procédure de diagnostic du véhicule."
   },
   {
    "attendu": "La commande doit faire réagir l’électrovanne et modifier l’angle mesuré. Résistance et alimentation conformes aux valeurs du constructeur, qui varient selon le moteur.",
    "nom": "Commande de l’électrovanne",
    "outil": "K7 compatible avec test actionneur et multimètre",
    "procedure": "Lancer le test actionneur si disponible. Contact coupé, contrôler ensuite connecteur, alimentation et continuité du faisceau d’après le schéma; ne pas appliquer directement une tension sans procédure."
   }
  ],
  "titre": "Calage VVT trop avancé — rangée 1",
  "validation": [
   "Niveau d’huile correct et absence de fuite importante",
   "Angles demandés et mesurés cohérents au ralenti et en accélération",
   "Aucun retour de P0011 après essai routier et relecture"
  ],
  "video_query": "diagnostiquer P0011 électrovanne VVT moteur Renault Hyundai"
 },
 "P0340": {
  "avertissement": "Si le moteur cale en roulant, éviter de poursuivre les trajets. Ne pas sonder les broches d’un calculateur au hasard : utiliser le schéma électrique du véhicule.",
  "causes": [
   "Capteur de position d’arbre à cames défectueux",
   "Connecteur desserré, oxydé ou faisceau coupé",
   "Alimentation ou masse du capteur absente",
   "Problème de cible de lecture ou de calage de distribution",
   "Défaut du calculateur moteur, plus rare"
  ],
  "code": "P0340",
  "difficulte": 3,
  "effacement": "Avec le K7, sauvegarder les données figées, réparer puis effacer le défaut dans le calculateur moteur. Faire plusieurs démarrages et un essai routier, puis relire les défauts présents et en attente. Si le défaut revient immédiatement, reprendre les contrôles électriques avant tout remplacement supplémentaire.",
  "etapes": [
   {
    "detail": "Confirmer le code et noter les autres défauts liés au vilebrequin, à l’arbre à cames ou à la distribution.",
    "titre": "Confirmer le défaut"
   },
   {
    "detail": "Moteur arrêté, examiner le capteur, son connecteur et le faisceau jusqu’au point accessible suivant. Réparer les fils frottés, étirés ou corrodés.",
    "titre": "Inspecter le capteur"
   },
   {
    "detail": "À l’aide du schéma électrique, contrôler l’alimentation, la masse et le signal. Selon le type de capteur, l’alimentation peut être différente; ne pas supposer une valeur universelle.",
    "titre": "Contrôler l’électricité"
   },
   {
    "detail": "Si le câblage est correct, vérifier le signal pendant le lancement au démarreur et comparer avec la documentation. Contrôler également le calage si le signal est absent ou incohérent.",
    "titre": "Vérifier le signal"
   },
   {
    "detail": "Remplacer le capteur uniquement si les contrôles le désignent, puis fixer le faisceau à l’écart des parties chaudes et mobiles.",
    "titre": "Réparer et remonter"
   }
  ],
  "gravite": "À vérifier rapidement",
  "outils": [
   "K7 ou lecteur OBD",
   "Multimètre numérique",
   "Oscilloscope conseillé pour examiner le signal",
   "Schéma électrique et outils de dépose du capteur"
  ],
  "pieces": [
   "Capteur d’arbre à cames : environ 20 à 120 €",
   "Connecteur ou portion de faisceau : environ 10 à 100 €",
   "Réparation de distribution si le calage est incorrect : coût très variable, souvent 200 à 800 € de pièces"
  ],
  "signification": "Le calculateur détecte un défaut dans le circuit du capteur de position d’arbre à cames. Le code ne prouve pas à lui seul que le capteur est à remplacer.",
  "symptomes": [
   "Démarrage long ou impossible",
   "Calages ou fonctionnement irrégulier",
   "Perte de puissance",
   "Voyant moteur allumé"
  ],
  "systeme": "Moteur — synchronisation arbre à cames et vilebrequin",
  "temps_min": 60,
  "tests": [
   {
    "attendu": "Pas de broche tordue, huile ou corrosion; fils non coupés et isolation intacte.",
    "nom": "Inspection visuelle",
    "outil": "Lampe et inspection manuelle",
    "procedure": "Contact coupé, débrancher la prise du capteur et examiner les broches, le verrouillage et le faisceau sur toute sa partie accessible."
   },
   {
    "attendu": "Alimentation et masse conformes au schéma électrique du véhicule. La valeur exacte dépend du type de capteur.",
    "nom": "Alimentation et masse",
    "outil": "Multimètre et schéma électrique",
    "procedure": "Mesurer uniquement les broches identifiées sur le schéma, avec la méthode prescrite. Éviter de court-circuiter les broches voisines."
   },
   {
    "attendu": "Signal régulier pendant le lancement au démarreur, de forme et d’amplitude conformes à la documentation; pas de coupures ou parasites.",
    "nom": "Signal du capteur",
    "outil": "Oscilloscope; K7 pour les données de synchronisation",
    "procedure": "Observer le signal au connecteur selon la procédure du véhicule et vérifier avec le K7 si la synchronisation arbre à cames/vilebrequin est reconnue."
   }
  ],
  "titre": "Circuit du capteur d’arbre à cames",
  "validation": [
   "Démarrages répétés sans hésitation anormale",
   "Synchronisation reconnue par le calculateur",
   "P0340 absent après essai et relecture"
  ],
  "video_query": "diagnostic P0340 capteur arbre à cames alimentation signal"
 },
 "P0505": {
  "avertissement": "Si le régime de ralenti devient imprévisible ou si le moteur cale dans la circulation, ne pas continuer à rouler. Sur un boîtier papillon électronique, ne pas forcer le volet à la main sans procédure constructeur.",
  "causes": [
   "Boîtier papillon ou passage d’air de ralenti encrassé",
   "Prise d’air sur une durite, le collecteur ou le circuit PCV",
   "Actuateur de ralenti défectueux sur les systèmes qui en possèdent un",
   "Connecteur, faisceau ou alimentation défaillante",
   "Adaptation du boîtier papillon nécessaire après intervention"
  ],
  "code": "P0505",
  "difficulte": 2,
  "effacement": "Après nettoyage ou réparation, utiliser le K7 pour effacer le défaut moteur et lancer une procédure d’apprentissage du ralenti si le véhicule la demande. Faire chauffer le moteur, vérifier le ralenti sans consommateurs puis avec climatisation si applicable, et relire les codes.",
  "etapes": [
   {
    "detail": "Lire les défauts associés et observer le régime demandé et réel au K7 avant de toucher au boîtier papillon.",
    "titre": "Lire les données moteur"
   },
   {
    "detail": "Contrôler les durites d’admission, colliers, raccords PCV et joints visibles. Rechercher une durite fendue ou débranchée.",
    "titre": "Chercher une prise d’air"
   },
   {
    "detail": "Inspecter le boîtier papillon et les passages d’air. Nettoyer avec un produit adapté, sans noyer le moteur électrique ni déplacer de force le volet.",
    "titre": "Nettoyer l’admission"
   },
   {
    "detail": "Vérifier la prise, le faisceau et l’actionneur de ralenti s’il existe. Utiliser un test actionneur ou la procédure électrique adaptée au modèle.",
    "titre": "Contrôler la commande"
   },
   {
    "detail": "Effectuer l’apprentissage du ralenti ou du boîtier papillon selon la procédure constructeur, puis contrôler le fonctionnement à chaud.",
    "titre": "Faire l’apprentissage"
   }
  ],
  "gravite": "À vérifier rapidement",
  "outils": [
   "K7 avec données en direct et, si possible, tests actionneurs",
   "Lampe et petit outillage",
   "Produit de nettoyage adapté au boîtier papillon",
   "Machine à fumée d’admission, si disponible"
  ],
  "pieces": [
   "Joint de boîtier ou durite : environ 5 à 60 €",
   "Actuateur de ralenti, si séparé : environ 30 à 150 €",
   "Boîtier papillon complet : environ 100 à 500 €"
  ],
  "signification": "Le calculateur n’arrive pas à réguler correctement le régime de ralenti. Selon le véhicule, la régulation se fait par un actuateur séparé ou par le boîtier papillon électronique.",
  "symptomes": [
   "Régime trop haut, trop bas ou instable au ralenti",
   "Moteur qui cale à l’arrêt",
   "Ralenti qui varie avec la climatisation ou les consommateurs électriques",
   "Voyant moteur allumé"
  ],
  "systeme": "Moteur — admission d’air et régulation du ralenti",
  "temps_min": 60,
  "tests": [
   {
    "attendu": "Le régime réel doit se stabiliser près de la consigne constructeur; la valeur varie selon le moteur et sa température.",
    "nom": "Comparaison régime réel et consigne",
    "outil": "K7 avec données moteur en direct",
    "procedure": "Moteur chaud, relever le régime demandé et le régime réel au ralenti, d’abord sans puis avec les consommateurs prévus par la procédure."
   },
   {
    "attendu": "Aucune fuite détectée sur les raccords et durites d’admission.",
    "nom": "Recherche de prise d’air",
    "outil": "Machine à fumée pour admission",
    "procedure": "Introduire la fumée à faible pression dans l’admission selon les consignes de la machine, moteur arrêté, puis repérer toute fumée sortant d’un raccord ou d’un joint."
   },
   {
    "attendu": "Le boîtier ou l’actuateur réagit à la commande et les données de position restent cohérentes, sans coupure. Valeurs précises selon le véhicule.",
    "nom": "Test de commande de ralenti",
    "outil": "K7 avec test actionneur",
    "procedure": "Lancer le test actionneur si disponible et observer simultanément le régime et la position papillon. Ne pas forcer mécaniquement un volet motorisé."
   }
  ],
  "titre": "Régulation du ralenti défaillante",
  "validation": [
   "Ralenti stable à froid puis à chaud selon le fonctionnement normal du véhicule",
   "Absence de prise d’air et de calage à l’arrêt",
   "P0505 absent après apprentissage et relecture"
  ],
  "video_query": "diagnostiquer P0505 ralenti boîtier papillon prise d'air"
 },
 "P0700": {
  "avertissement": "Ne pas poursuivre un trajet si la boîte patine, donne de forts à-coups, perd la motricité ou affiche un avertissement rouge. P0700 seul n’identifie pas la panne : ne pas remplacer une pièce sans lire les défauts du calculateur de boîte.",
  "causes": [
   "Défaut mémorisé dans le calculateur de transmission, révélé par un code plus précis",
   "Tension batterie faible ou problème de charge",
   "Connecteur ou faisceau de transmission endommagé",
   "Niveau ou état du fluide incorrect, si contrôlable sur ce modèle",
   "Défaillance interne de la transmission ou de son calculateur"
  ],
  "code": "P0700",
  "difficulte": 3,
  "effacement": "Avec le K7, lire et sauvegarder les défauts du calculateur de boîte (TCM), puis réparer la cause identifiée. Effacer ensuite les défauts dans le TCM et dans le calculateur moteur si nécessaire. Faire un essai prudent et relire les deux calculateurs. Un lecteur moteur générique peut ne pas accéder au TCM.",
  "etapes": [
   {
    "detail": "Lire les défauts moteur et boîte avec un K7 capable d’accéder au TCM. Noter les codes détaillés et les données figées avant tout effacement.",
    "titre": "Lire le calculateur de boîte"
   },
   {
    "detail": "Contrôler l’état de la batterie, les cosses et la charge. Une tension instable peut provoquer des défauts de communication ou de commande.",
    "titre": "Vérifier l’alimentation"
   },
   {
    "detail": "Examiner les connecteurs et faisceaux accessibles de la transmission, contact coupé, à la recherche d’huile, d’eau, de corrosion ou de fils abîmés.",
    "titre": "Inspecter le faisceau"
   },
   {
    "detail": "Ne contrôler le fluide que si la procédure est prévue pour ce modèle. Le niveau peut exiger une température précise, un véhicule parfaitement horizontal et un bouchon de contrôle particulier.",
    "titre": "Contrôler le fluide"
   },
   {
    "detail": "Réparer selon le code détaillé du TCM. Si un défaut interne ou une panne de commande reste présent, demander un diagnostic transmission avant remplacement.",
    "titre": "Traiter la cause réelle"
   }
  ],
  "gravite": "À vérifier rapidement",
  "outils": [
   "K7 compatible avec le calculateur de transmission",
   "Multimètre",
   "Chargeur ou testeur de batterie",
   "Documentation de contrôle du fluide correspondant à la boîte"
  ],
  "pieces": [
   "Batterie si elle est réellement défectueuse : environ 100 à 250 €",
   "Connecteur ou faisceau : environ 20 à 200 €",
   "Électrovanne ou élément de commande : environ 50 à 400 € selon la boîte",
   "Transmission ou calculateur : coût très variable, souvent plusieurs centaines à plusieurs milliers d’euros"
  ],
  "signification": "Le calculateur moteur a reçu ou mémorisé une demande de voyant provenant du calculateur de transmission. P0700 indique qu’il faut interroger le TCM; il ne désigne pas, à lui seul, la pièce en panne.",
  "symptomes": [
   "Voyant moteur ou avertissement de transmission",
   "Mode dégradé ou rapport bloqué",
   "Passages de rapports anormaux",
   "Patinage ou à-coups, parfois sans symptôme perceptible"
  ],
  "systeme": "Transmission automatique et communication entre calculateurs",
  "temps_min": 45,
  "tests": [
   {
    "attendu": "Le TCM fournit un ou plusieurs codes détaillés, ou confirme l’absence de défaut actif. P0700 seul ne suffit pas au diagnostic.",
    "nom": "Lecture du TCM",
    "outil": "K7 avec accès transmission",
    "procedure": "Interroger séparément le calculateur moteur et le calculateur de boîte. Sauvegarder les défauts et données figées sans les effacer."
   },
   {
    "attendu": "À titre indicatif, une batterie chargée est souvent autour de 12,4 à 12,7 V au repos et la charge moteur tournant autour de 13,5 à 14,8 V; vérifier les spécifications du véhicule et les conditions de mesure.",
    "nom": "Tension batterie et charge",
    "outil": "Multimètre ou testeur de batterie",
    "procedure": "Mesurer aux bornes de la batterie au repos, puis moteur tournant, et comparer aux indications constructeur. Vérifier aussi les cosses et masses."
   },
   {
    "attendu": "Niveau, température et état du fluide conformes à la procédure propre à la boîte; pas de fuite ni de particules anormales.",
    "nom": "Contrôle du fluide de transmission",
    "outil": "Outils prévus par la procédure constructeur",
    "procedure": "Suivre strictement la méthode de niveau du véhicule. Ne pas ouvrir un bouchon de boîte chaude sans connaître sa fonction et les risques."
   }
  ],
  "titre": "Demande de voyant par la transmission",
  "validation": [
   "Défauts détaillés du TCM réparés ou expliqués",
   "Passages de rapports normaux et absence de mode dégradé",
   "Aucun nouveau défaut dans le TCM ou le calculateur moteur après essai"
  ],
  "video_query": "diagnostic P0700 lire codes calculateur boîte TCM"
 },
 "P0715": {
  "avertissement": "Si la boîte perd la motricité, patine fortement ou passe brutalement les rapports, arrêter le véhicule. Éviter les essais routiers si le comportement est dangereux.",
  "causes": [
   "Capteur de vitesse d’entrée ou de turbine défectueux",
   "Faisceau ou connecteur du capteur abîmé",
   "Mauvais contact, corrosion ou défaut d’alimentation",
   "Débris métalliques ou problème mécanique affectant le signal",
   "Défaillance du calculateur de transmission"
  ],
  "code": "P0715",
  "difficulte": 3,
  "effacement": "Lire d’abord les codes du TCM avec le K7 et conserver les données figées. Après réparation, effacer dans le calculateur de transmission, effectuer uniquement un essai prudent si la boîte fonctionne sans danger, puis relire les données et codes du TCM.",
  "etapes": [
   {
    "detail": "Confirmer le code dans le TCM et relever les autres défauts de vitesse d’entrée, de sortie ou de rapport.",
    "titre": "Lire les défauts de boîte"
   },
   {
    "detail": "Repérer le capteur à l’aide de la documentation du véhicule. Examiner le connecteur et le faisceau, notamment près de la boîte où ils peuvent frotter ou être contaminés par l’huile.",
    "titre": "Inspecter le circuit"
   },
   {
    "detail": "Contrôler alimentation, masse et continuité uniquement selon le schéma électrique. Certains capteurs sont actifs : une mesure de résistance seule peut être non concluante ou inadaptée.",
    "titre": "Contrôler alimentation et masse"
   },
   {
    "detail": "Observer la vitesse d’entrée en données directes ou le signal du capteur. Comparer aux valeurs attendues pour l’état de boîte et les rapports sélectionnés.",
    "titre": "Vérifier le signal"
   },
   {
    "detail": "Remplacer le capteur uniquement si le faisceau et le signal le désignent. Si les vitesses restent incohérentes, faire examiner la boîte et le TCM.",
    "titre": "Réparer selon le résultat"
   }
  ],
  "gravite": "À vérifier rapidement",
  "outils": [
   "K7 avec accès au TCM et données transmission",
   "Multimètre et schéma électrique",
   "Oscilloscope conseillé selon le type de capteur",
   "Éclairage et outillage de dépose"
  ],
  "pieces": [
   "Capteur de vitesse d’entrée : environ 30 à 180 €",
   "Connecteur ou faisceau : environ 20 à 200 €",
   "Fluide de transmission conforme : environ 15 à 40 € par litre, quantité selon boîte"
  ],
  "signification": "Le calculateur de transmission détecte un défaut de circuit du capteur de vitesse d’entrée ou de turbine. Il faut confirmer le sens exact du capteur sur le véhicule et lire les autres codes du TCM.",
  "symptomes": [
   "Passages de rapports tardifs ou brutaux",
   "Boîte en mode dégradé",
   "Compteur ou données de vitesse incohérents selon le véhicule",
   "Voyant moteur ou transmission allumé"
  ],
  "systeme": "Transmission — mesure de vitesse d’entrée",
  "temps_min": 90,
  "tests": [
   {
    "attendu": "Prise verrouillée, broches propres et faisceau intact, sans huile ou corrosion gênant le contact.",
    "nom": "Inspection du connecteur",
    "outil": "Lampe et inspection visuelle",
    "procedure": "Contact coupé, examiner le connecteur et la portion accessible du faisceau du capteur, sans tirer sur les fils."
   },
   {
    "attendu": "La vitesse affichée doit être plausible et varier de façon cohérente avec l’état de la boîte; seuils exacts selon transmission.",
    "nom": "Vitesse d’entrée en direct",
    "outil": "K7 avec données TCM",
    "procedure": "Véhicule immobilisé ou lors d’un essai contrôlé par une personne compétente, observer la vitesse d’entrée et la comparer aux autres vitesses disponibles."
   },
   {
    "attendu": "Signal sans coupure et conforme au type de capteur et aux valeurs constructeur; pas de valeur universelle de résistance ou de tension.",
    "nom": "Contrôle électrique du capteur",
    "outil": "Multimètre ou oscilloscope et schéma électrique",
    "procedure": "Identifier d’abord le type de capteur. Contrôler ses broches selon le schéma, puis examiner le signal pendant la rotation selon la procédure de diagnostic."
   }
  ],
  "titre": "Circuit du capteur de vitesse d’entrée",
  "validation": [
   "Vitesse d’entrée affichée de façon cohérente par le TCM",
   "Passages de rapports normaux pendant un essai prudent",
   "P0715 absent après effacement et relecture"
  ],
  "video_query": "diagnostic P0715 capteur vitesse entrée boîte automatique"
 },
 "P0201": {
  "avertissement": "Risque d’incendie : travailler moteur froid, sans flamme ni étincelle. Pour déposer un injecteur, dépressuriser le circuit selon la procédure. Sur injection directe, le circuit peut rester à très haute pression : ne pas l’ouvrir sans équipement et compétence adaptés.",
  "causes": [
   "Connecteur ou faisceau de l’injecteur du cylindre 1 endommagé",
   "Injecteur du cylindre 1 en circuit ouvert ou en court-circuit",
   "Broches desserrées, oxydées ou mauvais contact",
   "Commande de l’injecteur défaillante au calculateur",
   "Défaut mécanique ou d’alimentation, parfois présent en plus du défaut électrique"
  ],
  "code": "P0201",
  "difficulte": 3,
  "effacement": "Avec le K7, noter les codes et données figées, réparer le circuit puis effacer dans le calculateur moteur. Démarrer et contrôler les ratés d’allumage ou de combustion, puis relire les défauts. Si le raté persiste, poursuivre le diagnostic avant d’utiliser le véhicule normalement.",
  "etapes": [
   {
    "detail": "Confirmer le cylindre 1 avec la documentation du moteur; son emplacement varie selon la disposition des cylindres.",
    "titre": "Identifier le cylindre 1"
   },
   {
    "detail": "Moteur froid et contact coupé, examiner la prise d’injecteur et le faisceau jusqu’au faisceau principal. Rechercher fils abîmés, huile, broches écartées ou verrou cassé.",
    "titre": "Inspecter le connecteur"
   },
   {
    "detail": "Débrancher l’injecteur et mesurer sa résistance uniquement si la méthode est autorisée pour ce type d’injecteur. Comparer avec la valeur constructeur et avec les autres injecteurs identiques.",
    "titre": "Vérifier l’injecteur"
   },
   {
    "detail": "Vérifier la commande avec un témoin de diagnostic compatible pour injection indirecte, ou un oscilloscope adapté. Ne pas envoyer directement du 12 V à la sortie du calculateur.",
    "titre": "Contrôler la commande"
   },
   {
    "detail": "Réparer le faisceau ou remplacer l’injecteur si les tests le confirment. Respecter les joints, couples et procédures de remise en pression du système.",
    "titre": "Réparer et remonter"
   }
  ],
  "gravite": "À vérifier rapidement",
  "outils": [
   "K7 avec compteurs de ratés si disponibles",
   "Multimètre",
   "Témoin de commande compatible ou oscilloscope",
   "Schéma électrique et outils de dépressurisation adaptés"
  ],
  "pieces": [
   "Injecteur : environ 40 à 250 € en injection indirecte; souvent plus cher en injection directe",
   "Connecteur ou réparation de faisceau : environ 10 à 120 €",
   "Joint d’injecteur : environ 5 à 40 €"
  ],
  "signification": "Le calculateur détecte un défaut électrique dans le circuit de commande de l’injecteur du cylindre numéro 1. Cela ne permet pas de distinguer à lui seul un injecteur, un fil ou une sortie de calculateur défectueux.",
  "symptomes": [
   "Moteur qui tremble ou tourne sur moins de cylindres",
   "Perte de puissance et accélération irrégulière",
   "Démarrage difficile",
   "Voyant moteur et parfois voyant clignotant"
  ],
  "systeme": "Moteur — injection de carburant, cylindre 1",
  "temps_min": 90,
  "tests": [
   {
    "attendu": "Prise verrouillée et broches propres; aucune coupure, brûlure ou trace de frottement sur le faisceau.",
    "nom": "Inspection du circuit",
    "outil": "Lampe et inspection visuelle",
    "procedure": "Moteur froid, contact coupé, débrancher la prise et examiner les broches, puis suivre le faisceau sur sa partie accessible."
   },
   {
    "attendu": "Valeur dans la plage constructeur et comparable aux injecteurs identiques. Une valeur universelle ne peut pas être donnée.",
    "nom": "Résistance de l’injecteur",
    "outil": "Multimètre",
    "procedure": "Injecteur débranché et circuit hors tension, mesurer entre les bornes uniquement si l’injecteur autorise ce contrôle. Ne jamais mesurer dans un circuit alimenté."
   },
   {
    "attendu": "Impulsions régulières au cylindre 1, comparables aux autres cylindres et conformes au type d’injection.",
    "nom": "Impulsion de commande",
    "outil": "Témoin compatible pour injection indirecte ou oscilloscope adapté",
    "procedure": "Contrôler la commande avec l’outil prévu par le constructeur. Pour l’injection directe, ne pas utiliser un témoin inadapté ni ouvrir le circuit haute pression."
   }
  ],
  "titre": "Circuit d’injecteur — cylindre 1",
  "validation": [
   "Moteur régulier et absence de fuite de carburant",
   "Commande et fonctionnement de l’injecteur cohérents",
   "P0201 et éventuels défauts de ratés absents après relecture"
  ],
  "video_query": "diagnostic P0201 circuit injecteur cylindre 1 test faisceau"
 },
 "P0121": {
  "avertissement": "Si la pédale d’accélérateur ou le papillon reste bloqué, couper le moteur dès que cela peut être fait sans danger et ne pas reprendre la route. Ne pas régler la butée du papillon.",
  "causes": [
   "Boîtier papillon encrassé ou capteur de position intégré usé",
   "Connecteur ou faisceau du capteur de position papillon A défectueux",
   "Alimentation de référence ou masse perturbée",
   "Défaut de pédale d’accélérateur ou incohérence entre signaux de position",
   "Défaut mécanique du papillon ou calculateur, plus rare"
  ],
  "code": "P0121",
  "difficulte": 3,
  "effacement": "Après réparation, effacer le code avec le K7 dans le calculateur moteur et effectuer l’apprentissage du papillon si nécessaire. Vérifier les positions en données directes lors d’une montée progressive de régime, puis relire les défauts après essai.",
  "etapes": [
   {
    "detail": "Lire les codes associés et comparer les données de position du papillon et de la pédale avant démontage.",
    "titre": "Lire les positions"
   },
   {
    "detail": "Contact coupé, inspecter la prise du boîtier papillon, le faisceau et les masses accessibles. Rechercher humidité, corrosion ou fil tendu.",
    "titre": "Inspecter les connexions"
   },
   {
    "detail": "Contrôler la référence et la masse d’après le schéma du véhicule. De nombreux capteurs utilisent une référence proche de 5 V, mais vérifier la valeur constructeur.",
    "titre": "Vérifier l’alimentation"
   },
   {
    "detail": "Observer les signaux de position au K7 pendant une commande progressive. Un signal qui saute ou se bloque oriente vers le capteur, le faisceau ou le mécanisme.",
    "titre": "Tester la progression"
   },
   {
    "detail": "Nettoyer ou remplacer le boîtier uniquement selon les résultats, puis effectuer son apprentissage si la procédure le demande.",
    "titre": "Réparer et réapprendre"
   }
  ],
  "gravite": "À vérifier rapidement",
  "outils": [
   "K7 avec données moteur en direct",
   "Multimètre et schéma électrique",
   "Produit de nettoyage adapté si encrassement confirmé",
   "Outils de dépose du boîtier papillon"
  ],
  "pieces": [
   "Connecteur ou faisceau : environ 10 à 120 €",
   "Boîtier papillon : environ 100 à 500 €",
   "Capteur séparé, si remplaçable sur ce modèle : environ 20 à 150 €"
  ],
  "signification": "Le signal du capteur de position papillon A est hors de la plage attendue ou n’évolue pas de façon cohérente. Le code ne désigne pas systématiquement un boîtier papillon complet.",
  "symptomes": [
   "Réponse à l’accélérateur irrégulière",
   "Régime limité ou mode dégradé",
   "Ralenti instable",
   "Voyant moteur allumé"
  ],
  "systeme": "Moteur — boîtier papillon et gestion de l’accélérateur",
  "temps_min": 60,
  "tests": [
   {
    "attendu": "Les positions évoluent sans saut ni interruption et restent cohérentes entre elles. Les pourcentages exacts dépendent du véhicule.",
    "nom": "Progression des positions",
    "outil": "K7 avec données moteur en direct",
    "procedure": "Contact mis, moteur arrêté, faire varier doucement la pédale et observer les positions de pédale et de papillon disponibles dans les données."
   },
   {
    "attendu": "Référence et masse conformes au schéma; certains véhicules utilisent une référence d’environ 5 V, à confirmer sur la documentation.",
    "nom": "Référence et masse",
    "outil": "Multimètre et schéma électrique",
    "procedure": "Identifier les broches avec le schéma et mesurer selon la méthode constructeur, sans toucher deux bornes à la fois."
   },
   {
    "attendu": "Papillon sans point dur et signal régulier pendant l’actionnement; ne pas forcer un volet motorisé.",
    "nom": "Contrôle mécanique et électrique",
    "outil": "K7 avec test actionneur, inspection visuelle",
    "procedure": "Lancer le test actionneur si disponible et observer le mouvement. Couper le contact avant toute inspection manuelle."
   }
  ],
  "titre": "Signal de position papillon hors plage",
  "validation": [
   "Réponse régulière à la pédale sans mode dégradé",
   "Positions papillon et pédale cohérentes dans les données K7",
   "P0121 absent après apprentissage et essai routier"
  ],
  "video_query": "diagnostic P0121 capteur position papillon test données live"
 },
 "P0442": {
  "avertissement": "Travailler dans un endroit ventilé, sans cigarette, flamme ni étincelle. Ne jamais mettre le circuit EVAP sous pression avec de l’air comprimé ordinaire : utiliser un équipement de fumée prévu à cet effet.",
  "causes": [
   "Bouchon de réservoir mal fermé, joint durci ou bouchon inadapté",
   "Petite fissure ou durite débranchée sur le circuit de vapeurs",
   "Joint ou raccord de canister, de réservoir ou de pompe à carburant non étanche",
   "Électrovanne de purge ou de mise à l’air qui ferme mal",
   "Canister fissuré, plus rarement"
  ],
  "code": "P0442",
  "difficulte": 2,
  "effacement": "Après réparation, effacer le code avec le K7 dans le calculateur moteur. Vérifier que le bouchon est serré et effectuer le cycle de conduite requis par le véhicule; le contrôle EVAP ne s’exécute pas forcément immédiatement. Relire les défauts présents et en attente. Un code permanent peut rester jusqu’à la réussite du moniteur EVAP.",
  "etapes": [
   {
    "detail": "Relever les données figées, puis vérifier que le bouchon est adapté, correctement fermé et que son joint n’est ni fendu ni écrasé.",
    "titre": "Contrôler le bouchon"
   },
   {
    "detail": "Inspecter les durites visibles entre le réservoir, le canister et les électrovannes, sans tirer sur les conduites fragiles.",
    "titre": "Inspecter les durites"
   },
   {
    "detail": "Si la fuite n’est pas visible, utiliser une machine à fumée EVAP à la pression prévue par l’appareil et le constructeur.",
    "titre": "Localiser la fuite"
   },
   {
    "detail": "Contrôler le fonctionnement de la purge et de la mise à l’air à l’aide des données ou tests actionneurs du K7.",
    "titre": "Tester les électrovannes"
   },
   {
    "detail": "Remplacer le joint, la durite ou l’élément identifié, puis vérifier l’étanchéité avant de remonter les protections.",
    "titre": "Réparer la fuite"
   }
  ],
  "gravite": "Rouler",
  "outils": [
   "K7 avec lecture des données moteur",
   "Lampe et petit outillage",
   "Machine à fumée conçue pour le circuit EVAP, si disponible",
   "Gants et lunettes de protection"
  ],
  "pieces": [
   "Bouchon de réservoir : environ 10 à 50 €",
   "Durite ou joint EVAP : environ 5 à 80 €",
   "Électrovanne de purge ou de mise à l’air : environ 30 à 180 €",
   "Canister : environ 100 à 400 €"
  ],
  "signification": "Le système de récupération des vapeurs de carburant détecte une petite fuite. Ce code indique la taille approximative de la fuite détectée, pas son emplacement.",
  "symptomes": [
   "Voyant moteur allumé sans différence de conduite",
   "Odeur d’essence possible",
   "Échec possible au contrôle antipollution",
   "Rarement, difficulté de démarrage après un plein"
  ],
  "systeme": "Antipollution — récupération des vapeurs de carburant (EVAP)",
  "temps_min": 75,
  "tests": [
   {
    "attendu": "Bouchon adapté, joint souple et intact, verrouillage correct; aucune saleté empêchant l’étanchéité.",
    "nom": "Inspection du bouchon",
    "outil": "Inspection visuelle",
    "procedure": "Dévisser le bouchon, examiner le joint et le col de remplissage, puis le revisser jusqu’au verrouillage prévu."
   },
   {
    "attendu": "Aucune fumée visible ne doit sortir des raccords, durites, joints ou du canister.",
    "nom": "Test fumée EVAP",
    "outil": "Machine à fumée EVAP",
    "procedure": "Raccorder l’appareil au point prévu et appliquer uniquement la pression prescrite par l’appareil et la documentation du véhicule."
   },
   {
    "attendu": "Les électrovannes répondent à la commande et ne laissent pas passer le débit lorsqu’elles doivent être fermées, selon les critères constructeur.",
    "nom": "Test des électrovannes",
    "outil": "K7 avec test actionneur",
    "procedure": "Commander séparément purge et mise à l’air, si le K7 le permet, et observer la réponse du système selon la procédure du véhicule."
   }
  ],
  "titre": "Petite fuite du circuit EVAP",
  "validation": [
   "Fuite localisée et réparée, bouchon étanche",
   "Aucune nouvelle odeur de carburant",
   "Moniteur EVAP réussi et P0442 absent après relecture"
  ],
  "video_query": "diagnostiquer P0442 petite fuite EVAP test fumée"
 },
 "P0133": {
  "avertissement": "Le capteur et le collecteur d’échappement deviennent très chauds. Éviter de travailler moteur chaud. Si le voyant moteur clignote ou si le moteur tourne très mal, limiter la conduite pour éviter d’endommager le catalyseur.",
  "causes": [
   "Sonde lambda amont vieillissante ou contaminée",
   "Fuite d’échappement avant ou près de la sonde",
   "Mélange moteur trop riche ou trop pauvre qui ralentit la réponse mesurée",
   "Faisceau ou connecteur de sonde endommagé",
   "Défaut de chauffage de sonde ou problème moteur associé"
  ],
  "code": "P0133",
  "difficulte": 3,
  "effacement": "Après réparation, effacer avec le K7 dans le calculateur moteur. Faire chauffer le moteur et effectuer un essai permettant le fonctionnement en boucle fermée, puis relire les données de la sonde et les défauts. Les valeurs de tension diffèrent entre une sonde classique et une sonde large bande.",
  "etapes": [
   {
    "detail": "Confirmer que le code désigne la sonde 1 en amont du catalyseur sur la rangée 1 pour le véhicule concerné, et relever les codes de mélange ou de ratés associés.",
    "titre": "Confirmer la sonde concernée"
   },
   {
    "detail": "Moteur froid, examiner le connecteur et le faisceau près de l’échappement; chercher fils fondus, frottés ou pris dans une protection.",
    "titre": "Inspecter le faisceau"
   },
   {
    "detail": "Rechercher une fuite d’échappement avant la sonde et vérifier le chauffage de sonde si un code associé est présent.",
    "titre": "Chercher une cause externe"
   },
   {
    "detail": "À chaud, observer la réponse de la sonde avec le K7 et comparer aux spécifications du type de sonde. Vérifier les corrections de richesse et le fonctionnement en boucle fermée.",
    "titre": "Évaluer la réponse"
   },
   {
    "detail": "Remplacer la sonde uniquement si le faisceau, les fuites et les défauts de mélange sont écartés. Utiliser une pièce correspondant exactement au véhicule.",
    "titre": "Remplacer si confirmé"
   }
  ],
  "gravite": "À vérifier rapidement",
  "outils": [
   "K7 avec graphique de données moteur et corrections carburant",
   "Lampe d’inspection",
   "Multimètre selon le schéma",
   "Douille spéciale pour sonde lambda, si dépose nécessaire"
  ],
  "pieces": [
   "Sonde lambda amont : environ 50 à 250 €",
   "Connecteur ou réparation de faisceau : environ 10 à 120 €",
   "Joint ou élément d’échappement : environ 10 à 200 €"
  ],
  "signification": "Le calculateur estime que la sonde d’oxygène amont de la rangée 1 répond trop lentement aux changements du mélange. P0133 n’indique pas automatiquement que la sonde est seule en cause.",
  "symptomes": [
   "Voyant moteur allumé",
   "Consommation ou émissions en hausse",
   "Réponse moteur parfois moins régulière",
   "Aucun symptôme perceptible dans certains cas"
  ],
  "systeme": "Antipollution — sonde lambda amont, rangée 1",
  "temps_min": 75,
  "tests": [
   {
    "attendu": "En boucle fermée, une sonde classique amont doit réagir rapidement; une sonde large bande se juge avec ses données et spécifications propres. Ne pas appliquer une valeur unique à tous les véhicules.",
    "nom": "Réponse de la sonde",
    "outil": "K7 avec graphique des données",
    "procedure": "Moteur à température normale, afficher le signal de la sonde amont et les corrections de richesse. Comparer sa réponse aux variations de régime et à la documentation du véhicule."
   },
   {
    "attendu": "Aucune fuite en amont de la sonde ou à son raccordement.",
    "nom": "Étanchéité de l’échappement",
    "outil": "Inspection visuelle et, si disponible, test fumée adapté",
    "procedure": "Échappement froid, inspecter le collecteur, les joints et le raccord de sonde. Rechercher traces de suie ou fuite audible."
   },
   {
    "attendu": "Chauffage, alimentation et masse conformes au schéma et aux valeurs constructeur; pas de court-circuit ni de coupure.",
    "nom": "Contrôle électrique",
    "outil": "Multimètre et schéma électrique",
    "procedure": "Contact coupé, identifier les fils de chauffage et de signal sur le schéma, puis effectuer les contrôles prescrits sans confondre les circuits."
   }
  ],
  "titre": "Réponse lente de la sonde lambda amont",
  "validation": [
   "Sonde réactive selon les spécifications du véhicule en boucle fermée",
   "Corrections de richesse cohérentes et absence de fuite d’échappement",
   "P0133 absent après cycle de conduite et relecture"
  ],
  "video_query": "diagnostic P0133 sonde lambda amont réponse lente"
 },
 "C0035": {
  "avertissement": "Le code C0035 varie selon le constructeur; sur certains véhicules il concerne le circuit du capteur de vitesse de roue avant gauche, mais il faut confirmer avec le K7 et la documentation du véhicule. Avant toute intervention physique sur le freinage ou près des faisceaux de retenue : couper le contact, débrancher la borne négative de la batterie et attendre le délai prescrit par le constructeur (souvent au moins 10 minutes si un système pyrotechnique est concerné). Ne jamais tester au multimètre un circuit d’airbag ou de prétensionneur. Ne travailler qu’avec le véhicule solidement posé sur chandelles.",
  "causes": [
   "Capteur de vitesse de roue concerné défectueux ou encrassé",
   "Faisceau ou connecteur près de la roue abîmé",
   "Couronne magnétique ou cible de lecture endommagée ou sale",
   "Roulement avec encodeur magnétique défectueux",
   "Défaut du calculateur ABS/ESC, plus rare"
  ],
  "code": "C0035",
  "difficulte": 3,
  "effacement": "Avant toute déconnexion de batterie, lire et sauvegarder les défauts ABS et les données disponibles avec le K7. Après réparation, effacer le défaut dans le calculateur ABS/ESC, effectuer un essai prudent à faible vitesse dans un endroit sûr et relire le calculateur. Si le voyant reste allumé, ne pas considérer le défaut comme réparé.",
  "etapes": [
   {
    "detail": "Lire le code dans le calculateur ABS/ESC avec le K7 et confirmer, dans la documentation correspondant au véhicule, la roue et le circuit concernés.",
    "titre": "Confirmer la roue concernée"
   },
   {
    "detail": "Couper le contact, débrancher la borne négative et attendre le délai constructeur avant toute intervention physique sur le freinage ou près des faisceaux de retenue.",
    "titre": "Sécuriser le véhicule"
   },
   {
    "detail": "Lever le véhicule aux points prévus et le poser sur chandelles. Examiner le capteur, son câble, ses fixations et le connecteur, sans tirer sur le faisceau.",
    "titre": "Inspecter le capteur"
   },
   {
    "detail": "Nettoyer la zone de lecture si elle est contaminée et vérifier la cible ou l’encodeur du roulement. Une fissure ou une cible détériorée peut rendre le signal intermittent.",
    "titre": "Vérifier la cible"
   },
   {
    "detail": "Contrôler la vitesse de chaque roue avec le K7 et, si nécessaire, le signal électrique selon le type de capteur. Ne pas mesurer un circuit pyrotechnique au multimètre.",
    "titre": "Comparer les signaux"
   },
   {
    "detail": "Remplacer le capteur ou le roulement uniquement si les essais le désignent, puis fixer le câble comme à l’origine et remettre les roues conformément à la procédure du véhicule.",
    "titre": "Réparer et remonter"
   }
  ],
  "gravite": "À vérifier rapidement",
  "outils": [
   "K7 avec accès ABS/ESC et vitesses de roues en direct",
   "Cric, chandelles et cales de roue",
   "Lampe et outils de dépose adaptés",
   "Oscilloscope ou testeur de capteur compatible, si nécessaire"
  ],
  "pieces": [
   "Capteur ABS de roue : environ 25 à 150 €",
   "Roulement avec encodeur magnétique : environ 60 à 250 €",
   "Réparation de faisceau ou connecteur : environ 10 à 120 €"
  ],
  "signification": "C0035 est un code de châssis dont la définition exacte dépend du constructeur et du modèle. Sur certains véhicules, il indique un défaut du circuit du capteur de vitesse de roue avant gauche; confirmer impérativement l’emplacement avant d’intervenir.",
  "symptomes": [
   "Voyant ABS ou ESC allumé",
   "ABS, antipatinage ou contrôle de stabilité désactivé",
   "Vitesse d’une roue incohérente dans les données du calculateur",
   "Intervention ABS anormale à très faible vitesse, parfois"
  ],
  "systeme": "Freinage — ABS/ESC et capteur de vitesse de roue",
  "temps_min": 60,
  "tests": [
   {
    "attendu": "Le K7 identifie la roue et le défaut de façon compatible avec la documentation du véhicule; les codes associés sont relevés.",
    "nom": "Lecture du calculateur ABS",
    "outil": "K7 avec accès ABS/ESC",
    "procedure": "Interroger le calculateur ABS/ESC, sauvegarder les codes et consulter les données figées avant tout effacement."
   },
   {
    "attendu": "À vitesse lente et en ligne droite, les vitesses des roues doivent être proches les unes des autres, sans valeur qui tombe à zéro ou saute.",
    "nom": "Comparaison des vitesses de roues",
    "outil": "K7 avec données ABS en direct",
    "procedure": "Après remontage et dans une zone sûre, observer les vitesses de roues pendant un déplacement lent. Arrêter immédiatement si le freinage ou la direction semble anormal."
   },
   {
    "attendu": "Signal régulier conforme au type de capteur; la forme et l’amplitude dépendent du capteur et de la cible.",
    "nom": "Contrôle du capteur",
    "outil": "Oscilloscope ou testeur ABS compatible",
    "procedure": "Avec le véhicule sécurisé et le circuit identifié, examiner le signal au connecteur du capteur. Ne pas appliquer une mesure de résistance universelle aux capteurs actifs."
   }
  ],
  "titre": "Défaut de capteur de vitesse de roue",
  "validation": [
   "Aucun défaut actif dans le calculateur ABS/ESC",
   "Vitesses de roues cohérentes à faible vitesse",
   "Voyants ABS et ESC éteints après contrôle et essai prudent",
   "Freinage normal; arrêt immédiat du véhicule si un voyant rouge de freinage ou une anomalie apparaît"
  ],
  "video_query": "diagnostic C0035 capteur ABS vitesse roue test données live"
 }
};
