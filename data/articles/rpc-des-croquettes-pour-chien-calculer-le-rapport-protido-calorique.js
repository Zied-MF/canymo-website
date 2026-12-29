const article = {
  slug: 'rpc-chien-calcul-rapport-protido-calorique',
  title: 'RPC du chien : calculer le rapport protido-calorique',
  date: '21 décembre 2026',
  category: 'Nutrition',
  color: '#7a5c1e',
  excerpt: 'Le calcul du RPC pas à pas depuis l’étiquette, avec un exemple chiffré, trois croquettes comparées et la lecture du résultat pour un chien en surpoids.',
  contentHtml: '' +
'<p>Le RPC d’une croquette pour chien se calcule en trois gestes. Tu lis le pourcentage de protéines et l’énergie métabolisable sur l’étiquette, tu divises l’un par l’autre, puis tu multiplies par 1 000. Le résultat s’exprime en grammes de protéines pour 1 000 kcal. Il compare mieux deux paquets que le seul pourcentage de protéines, parce qu’il tient compte de la densité énergétique de l’aliment.</p>' +
'<p>C’est surtout utile quand ton chien est en surpoids. Sa ration baisse, et il faut que ses protéines ne baissent pas avec elle. Dans cet article, tu pars de ton paquet et tu fais le calcul avec un exemple chiffré. Tu estimes aussi les glucides, puis tu compares trois étiquettes fictives. Les repères viennent de la FEDIAF, de l’AAHA et de thèses vétérinaires. Ce sont des ordres de grandeur : ton vétérinaire reste le mieux placé pour adapter l’alimentation de ton chien.</p>' +

'<h2>Qu’est-ce que le RPC ?</h2>' +
'<p><strong>Le RPC, ou rapport protido-calorique, indique combien de grammes de protéines un aliment apporte pour 1 000 kcal.</strong> Une thèse vétérinaire déposée sur Dumas le décrit comme une grandeur exprimée en grammes de protéines pour 1 000 kcal d’énergie métabolisable. Elle permet de situer le besoin protéique de l’animal par rapport à son apport d’énergie (<a href="https://dumas.ccsd.cnrs.fr/dumas-04981675v1/file/A-2018-101.pdf" target="_blank" rel="noopener">thèse vétérinaire Smart-Nutrition.Vet, Dumas</a>).</p>' +
'<p>Pourquoi ne pas se contenter du pourcentage de protéines ? Parce qu’il ne dit rien de la densité énergétique. Un paquet à 30 % de protéines et 400 kcal pour 100 g donne un RPC de 75. Un autre à 28 % et 350 kcal pour 100 g monte à 80. Le second apporte donc plus de protéines à énergie égale, malgré un pourcentage plus bas.</p>' +
'<p>Cela compte surtout quand la ration diminue. Si tu donnes moins de croquettes pour faire perdre du poids à ton chien, il reçoit aussi moins de protéines. À moins que l’aliment n’en soit assez riche par calorie.</p>' +

'<h2>La formule du RPC pas à pas</h2>' +
'<p><strong>RPC = (protéines brutes en % ÷ kcal pour 100 g) × 1 000.</strong> Les lignes directrices de l’AAHA donnent la même formule en kcal/kg : (% de protéines brutes ÷ kcal/kg) × 10 000. Leur exemple : un aliment à 21 % de protéines et 3 490 kcal/kg apporte 60 g de protéines pour 1 000 kcal (<a href="https://www.aaha.org/wp-content/uploads/globalassets/02-guidelines/weight-management/2014-AAHA-Weight-Management-Guidelines-for-Dogs-and-Cats" target="_blank" rel="noopener">AAHA, lignes directrices 2014</a>).</p>' +
'<h3>Les quatre étapes</h3>' +
'<ul>' +
'<li><strong>Étape 1 :</strong> repère le taux de protéines brutes dans les constituants analytiques.</li>' +
'<li><strong>Étape 2 :</strong> trouve l’énergie métabolisable (EM). Si elle est en kcal/kg, divise par 10 pour obtenir des kcal pour 100 g. Si elle est en kJ, divise par 4,184 pour passer en kcal.</li>' +
'<li><strong>Étape 3 :</strong> divise le pourcentage de protéines par les kcal pour 100 g.</li>' +
'<li><strong>Étape 4 :</strong> multiplie par 1 000 et arrondis à l’unité.</li>' +
'</ul>' +
'<h3>Un exemple chiffré complet</h3>' +
'<p>Prends ce paquet fictif : protéines brutes 26 %, matières grasses 12 %, cellulose brute 3 %, cendres brutes 7 %, humidité 9 % et énergie métabolisable 3 600 kcal/kg, soit 360 kcal pour 100 g.</p>' +
'<ul>' +
'<li>26 ÷ 360 = 0,0722</li>' +
'<li>0,0722 × 1 000 = <strong>72 g de protéines pour 1 000 kcal</strong></li>' +
'</ul>' +
'<p>L’humidité et les cendres n’interviennent pas dans le RPC. Elles servent à estimer les glucides, dans la section suivante.</p>' +
'<p>Si l’énergie n’est pas indiquée, tu peux l’estimer avec l’équation d’Atwater : 4 × % protéines + 9 × % matières grasses + 4 × % extractif non azoté (<a href="https://www2.vetagro-sup.fr/bib/fondoc/th_sout/th_pdf/2008lyon093.pdf" target="_blank" rel="noopener">thèse de l’École nationale vétérinaire de Lyon, 2008</a>). Pour notre exemple : 4 × 26 + 9 × 12 + 4 × 43 = 384 kcal pour 100 g. C’est un peu plus que les 360 kcal annoncés, ce qui est normal : le calcul ignore la digestibilité. La même thèse indique que l’énergie digestible représente environ 88 à 90 % de l’énergie brute selon le nutriment (<a href="https://www2.vetagro-sup.fr/bib/fondoc/th_sout/th_pdf/2008lyon093.pdf" target="_blank" rel="noopener">École nationale vétérinaire de Lyon</a>). Quand le fabricant donne l’EM, garde son chiffre.</p>' +
'<h3>Les erreurs fréquentes</h3>' +
'<ul>' +
'<li>Diviser par des kcal/kg au lieu de kcal pour 100 g : le résultat est alors dix fois trop petit.</li>' +
'<li>Mélanger des protéines sur matière sèche et une énergie sur produit tel quel.</li>' +
'<li>Utiliser les kcal par tasse ou par mesure sans repasser en kcal pour 100 g.</li>' +
'<li>Comparer une pâtée et une croquette sans garder la même base pour les deux.</li>' +
'</ul>' +

'<h2>Estimer les glucides d’une croquette</h2>' +
'<p><strong>Les glucides se calculent par différence : 100 − (protéines + matières grasses + cellulose brute + cendres + humidité).</strong> Le résultat s’appelle l’extractif non azoté (ENA). C’est une estimation, pas une mesure de laboratoire, et l’étiquette ne l’affiche pas.</p>' +
'<p>Avec notre paquet fictif : 100 − (26 + 12 + 3 + 7 + 9) = <strong>43 %</strong> de glucides estimés. Pour comparer avec un autre aliment, tu peux le ramener à la matière sèche : 43 ÷ 0,91 ≈ 47 %. Tu peux aussi le rapporter à l’énergie : 43 g pour 360 kcal, soit environ 119 g pour 1 000 kcal. Cette dernière version est la plus juste quand les paquets n’ont pas la même densité énergétique.</p>' +
'<p>Si l’humidité n’est pas indiquée, ce qui arrive souvent sur les croquettes sèches, utilise une valeur de 8 à 10 %. Le résultat varie alors de quelques points seulement.</p>' +
'<p>Retiens trois limites. L’ENA ne se confond pas avec l’amidon : il regroupe aussi des fibres que la cellulose brute ne capte pas. Il cumule toutes les marges d’erreur des autres valeurs. Enfin, je n’ai trouvé aucun seuil officiel de glucides pour le chien dans les sources vétérinaires consultées. Les chiffres « à ne pas dépasser » qui circulent en ligne sont des repères de marque ou de blog. Pour le débat glucides contre protéines, vois nos <a href="/blog/nutrition-chien-mythes">mythes sur la nutrition</a>.</p>' +

'<h2>Quel RPC viser selon le profil</h2>' +
'<p><strong>Il n’existe pas de RPC idéal unique : les textes de référence donnent un plancher, et le besoin réel monte quand l’apport d’énergie baisse.</strong> Chez le chien ou le chat en bonne santé, la thèse Dumas citée plus haut indique qu’il n’existe pas de RPC maximal (<a href="https://dumas.ccsd.cnrs.fr/dumas-04981675v1/file/A-2018-101.pdf" target="_blank" rel="noopener">thèse vétérinaire, Dumas</a>). Voici les repères que j’ai pu vérifier.</p>' +
'<table>' +
'<thead><tr><th>Situation</th><th>Repère</th><th>Source</th></tr></thead>' +
'<tbody>' +
'<tr><td>Chien adulte, minimum d’un aliment complet</td><td>45 à 52,1 g pour 1 000 kcal, selon que le chien consomme 110 ou 95 kcal par kg^0,75</td><td><a href="https://www.ukpetfood.org/static/d84e62a5-b026-4af8-88dfc86e2ab9664e/FEDIAF-Nutrition-Guide-Dogs-Cats-2024.pdf" target="_blank" rel="noopener">FEDIAF, lignes directrices 2024</a></td></tr>' +
'<tr><td>Chien adulte, même minimum par poids métabolique</td><td>4,95 g de protéines par kg^0,75 et par jour</td><td><a href="https://europeanpetfood.org/wp-content/uploads/2022/03/Updated-Nutritional-Guidelines.pdf" target="_blank" rel="noopener">FEDIAF, lignes directrices</a></td></tr>' +
'<tr><td>Chiot, fin de croissance</td><td>50 g pour 1 000 kcal</td><td><a href="https://www.ukpetfood.org/static/d84e62a5-b026-4af8-88dfc86e2ab9664e/FEDIAF-Nutrition-Guide-Dogs-Cats-2024.pdf" target="_blank" rel="noopener">FEDIAF, lignes directrices 2024</a></td></tr>' +
'<tr><td>Chiot en début de croissance, reproduction</td><td>62,5 g pour 1 000 kcal</td><td><a href="https://www.ukpetfood.org/static/d84e62a5-b026-4af8-88dfc86e2ab9664e/FEDIAF-Nutrition-Guide-Dogs-Cats-2024.pdf" target="_blank" rel="noopener">FEDIAF, lignes directrices 2024</a></td></tr>' +
'<tr><td>Chien à faire maigrir</td><td>au moins 2,5 g de protéines par kg de poids idéal et par jour</td><td><a href="https://jaaha.kglmeridian.com/view/journals/aaha/50/1/article-p1.xml" target="_blank" rel="noopener">AAHA, lignes directrices 2014</a></td></tr>' +
'</tbody></table>' +
'<p>Un minimum n’est pas une cible. Le chien stérilisé et sédentaire dépense moins d’énergie : pour la même quantité de protéines, il lui faut un aliment plus riche en protéines par calorie. Une étude sur 14 chiens adultes suivis 26 semaines après stérilisation a comparé deux aliments à 59,7 et 94 g de protéines pour 1 000 kcal. Avec 59,7 g, la masse grasse a augmenté, même sans changement de poids (<a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC5672309/" target="_blank" rel="noopener">Kawauchi et al., Journal of Nutritional Science, 2017</a>). L’échantillon est petit et l’étude porte sur le maintien du poids, donc c’est un indice et non une règle.</p>' +

'<h2>RPC et perte de poids</h2>' +
'<p><strong>Pendant un régime, vise un RPC assez élevé pour que les protéines restent suffisantes malgré la ration réduite.</strong> Les lignes directrices 2021 de l’AAHA indiquent que les aliments riches en protéines peuvent préserver la masse maigre pendant une restriction calorique. Elles recommandent une perte de 1 à 2 % du poids par semaine (<a href="https://www.aaha.org/trends-magazine/publications/nutritional-guidelines/" target="_blank" rel="noopener">AAHA, synthèse 2021</a>).</p>' +
'<h3>La méthode en quatre temps</h3>' +
'<ul>' +
'<li>Note le poids idéal de ton chien, avec ton vétérinaire.</li>' +
'<li>Détermine la ration journalière en kcal avec ton vétérinaire ou avec notre <a href="/calculateur-ration-chien">calculateur de ration</a>.</li>' +
'<li>Calcule les protéines apportées : RPC × kcal ÷ 1 000.</li>' +
'<li>Compare au repère de 2,5 g par kg de poids idéal.</li>' +
'</ul>' +
'<h3>Trois étiquettes fictives comparées</h3>' +
'<p>Les trois paquets ci-dessous sont inventés et sans marque. Les pourcentages sont ceux du paquet tel quel.</p>' +
'<table>' +
'<thead><tr><th>Étiquette</th><th>Protéines</th><th>Matières grasses</th><th>Cellulose</th><th>Cendres</th><th>Humidité</th><th>kcal/100 g</th><th>RPC</th><th>Glucides (ENA)</th></tr></thead>' +
'<tbody>' +
'<tr><td>A</td><td>26 %</td><td>12 %</td><td>3 %</td><td>7 %</td><td>9 %</td><td>360</td><td>72</td><td>43 %</td></tr>' +
'<tr><td>B</td><td>30 %</td><td>10 %</td><td>4 %</td><td>7,5 %</td><td>9 %</td><td>340</td><td>88</td><td>39,5 %</td></tr>' +
'<tr><td>C</td><td>34 %</td><td>9 %</td><td>8 %</td><td>7,5 %</td><td>9 %</td><td>330</td><td>103</td><td>32,5 %</td></tr>' +
'</tbody></table>' +
'<p>Prenons un chien de 20 kg de poids idéal, dont la ration de régime a été fixée à 570 kcal par jour. Cette valeur est hypothétique : la tienne dépendra de ton chien et de ton vétérinaire.</p>' +
'<table>' +
'<thead><tr><th>Étiquette</th><th>Ration pour 570 kcal</th><th>Protéines par jour</th><th>Par kg de poids idéal</th><th>Repère de 2,5 g</th></tr></thead>' +
'<tbody>' +
'<tr><td>A</td><td>158 g</td><td>41,2 g</td><td>2,06 g</td><td>non atteint</td></tr>' +
'<tr><td>B</td><td>168 g</td><td>50,3 g</td><td>2,51 g</td><td>juste atteint</td></tr>' +
'<tr><td>C</td><td>173 g</td><td>58,7 g</td><td>2,94 g</td><td>atteint</td></tr>' +
'</tbody></table>' +
'<p>Le paquet A paraît correct pour un chien adulte qui garde son poids. Il devient juste dès que la ration est réduite. Le paquet C apporte plus de protéines et moins de glucides estimés, et il te laisse 15 g de croquettes en plus dans la gamelle pour le même nombre de kcal. Ce dernier point peut aider à rassurer un chien qui a faim. Pour faire ce calcul sur de vraies recettes, le <a href="/comparateur/croquettes-chien">comparateur de croquettes pour chien</a> donne pour chacune les protéines et l’énergie publiées par le fabricant.</p>' +
'<h3>Le RPC minimal selon le gabarit</h3>' +
'<p>Voici le RPC minimal pour atteindre 2,5 g de protéines par kg de poids idéal. L’illustration suppose une ration de 60 kcal par kg^0,75 de poids idéal. C’est une hypothèse de calcul, proche de la moyenne de 63 ± 10,2 kcal/kg^0,75 relevée sur 12 semaines de régime (<a href="https://www.aaha.org/trends-magazine/publications/nutritional-guidelines/" target="_blank" rel="noopener">AAHA, synthèse 2021</a>), et non une prescription.</p>' +
'<table>' +
'<thead><tr><th>Poids idéal</th><th>Ration illustrative</th><th>Protéines à viser (2,5 g/kg)</th><th>RPC minimal</th></tr></thead>' +
'<tbody>' +
'<tr><td>5 kg</td><td>200 kcal</td><td>12,5 g</td><td>62</td></tr>' +
'<tr><td>10 kg</td><td>337 kcal</td><td>25 g</td><td>74</td></tr>' +
'<tr><td>20 kg</td><td>567 kcal</td><td>50 g</td><td>88</td></tr>' +
'<tr><td>30 kg</td><td>769 kcal</td><td>75 g</td><td>98</td></tr>' +
'<tr><td>40 kg</td><td>955 kcal</td><td>100 g</td><td>105</td></tr>' +
'</tbody></table>' +
'<p>Plus le chien est grand, plus le RPC nécessaire augmente. Un grand chien en régime mange moins de kcal par kilo, et ses protéines doivent tenir dans une ration plus serrée.</p>' +
'<p>La perte de poids varie beaucoup d’un chien à l’autre. Une thèse de l’École nationale vétérinaire d’Alfort rapporte qu’une même restriction énergétique standardisée a entraîné des pertes de 4,8 à 27,8 % en 12 semaines selon les chiens (<a href="https://theses.vet-alfort.fr/telecharger.php?id=946" target="_blank" rel="noopener">thèse vétérinaire, École nationale vétérinaire d’Alfort, 2006</a>). Pèse ton chien régulièrement et ajuste la ration avec ton vétérinaire. Pour le déroulé semaine par semaine, consulte notre programme pour <a href="/blog/faire-maigrir-son-chien-programme-8-semaines">faire maigrir son chien</a>. Pour convertir les kcal en grammes de gamelle, vois comment <a href="/blog/quantite-croquettes-chien-calculer-ration">calculer la quantité de croquettes</a>.</p>' +
'<p>Un changement brutal d’aliment, une perte d’appétit, une fatigue inhabituelle ou une soif excessive pendant le régime justifient une consultation vétérinaire. Les résultats varient d’un chien à l’autre et rien ne les garantit.</p>' +

'<h2>Les limites de l’indicateur</h2>' +
'<p><strong>Le RPC mesure une quantité de protéines brutes par calorie, pas la qualité de ces protéines ni la qualité globale de l’aliment.</strong> Voici ce qu’il ne dit pas.</p>' +
'<ul>' +
'<li><strong>La digestibilité :</strong> les niveaux de la FEDIAF supposent une digestibilité apparente des protéines de 80 % (<a href="https://www.ivh-online.de/fileadmin/ivh/user_upload/Branchenleitlinien/FEDIAF_Nutritional_Guidelines_2020_20200917.pdf" target="_blank" rel="noopener">FEDIAF, lignes directrices 2020</a>). Deux aliments au même RPC peuvent donc ne pas se valoir.</li>' +
'<li><strong>L’origine des protéines :</strong> les protéines brutes comptent tout l’azote, quelle que soit la source. Le profil en acides aminés n’apparaît pas sur le paquet.</li>' +
'<li><strong>L’énergie annoncée :</strong> elle est souvent calculée plutôt que mesurée, ce qui fait bouger le RPC de quelques points.</li>' +
'<li><strong>Le reste de la recette :</strong> matières grasses, fibres et satiété ne sont pas dans le calcul. L’AAHA note que protéines et fibres peuvent favoriser la satiété (<a href="https://www.aaha.org/trends-magazine/publications/nutritional-guidelines/" target="_blank" rel="noopener">AAHA, synthèse 2021</a>).</li>' +
'<li><strong>Les situations médicales :</strong> en cas de maladie rénale, cardiaque ou digestive, le bon niveau de protéines se décide avec ton vétérinaire. Ne le déduis pas d’un simple calcul.</li>' +
'</ul>' +

'<h2>Questions fréquentes</h2>' +
'<h3>Quel RPC est « bon » pour un chien ?</h3>' +
'<p>Il n’y a pas de valeur unique. Pour un adulte, le minimum d’un aliment complet se situe entre 45 et 52,1 g pour 1 000 kcal d’après la <a href="https://www.ukpetfood.org/static/d84e62a5-b026-4af8-88dfc86e2ab9664e/FEDIAF-Nutrition-Guide-Dogs-Cats-2024.pdf" target="_blank" rel="noopener">FEDIAF</a>. Un chien stérilisé, sédentaire ou en régime a intérêt à avoir davantage. Le tableau par gabarit plus haut te donne un point de départ.</p>' +
'<h3>Peut-on calculer le RPC d’une pâtée ?</h3>' +
'<p>Oui, avec la même formule, à condition de prendre protéines et kcal sur la même base (produit tel quel). Une pâtée à 8 % de protéines et 90 kcal pour 100 g donne un RPC d’environ 89. Son faible pourcentage de protéines s’explique par la grande quantité d’eau.</p>' +
'<h3>Un RPC élevé est-il dangereux ?</h3>' +
'<p>Chez un chien en bonne santé, la thèse Dumas citée plus haut ne signale pas de maximum (<a href="https://dumas.ccsd.cnrs.fr/dumas-04981675v1/file/A-2018-101.pdf" target="_blank" rel="noopener">thèse vétérinaire, Dumas</a>). Si ton chien a une maladie connue, notamment rénale, demande l’avis de ton vétérinaire avant de changer d’aliment.</p>' +
'<h3>Pourquoi mon résultat diffère-t-il de celui du fabricant ?</h3>' +
'<p>Trois causes reviennent souvent. L’énergie utilisée n’est pas la même, car elle peut être mesurée, calculée ou brute. Les unités sont mal converties (kcal/kg et kcal pour 100 g). Le fabricant exprime ses protéines sur matière sèche. Refais le calcul en vérifiant chacun de ces points.</p>' +

'<h2>Conclusion</h2>' +
'<p>Le rapport protido-calorique se calcule en quelques secondes depuis l’étiquette : protéines divisées par kcal pour 100 g, multipliées par 1 000. Son vrai intérêt apparaît quand la ration diminue. Compare alors les protéines réellement apportées par jour au repère de 2,5 g par kg de poids idéal, en gardant en tête que le RPC ignore la qualité des protéines. Pour la suite, passe au <a href="/calculateur-ration-chien">calculateur de ration</a> et parles-en à ton vétérinaire.</p>' +

'<h2>Sources</h2>' +
'<ul>' +
'<li><a href="https://www.ukpetfood.org/static/d84e62a5-b026-4af8-88dfc86e2ab9664e/FEDIAF-Nutrition-Guide-Dogs-Cats-2024.pdf" target="_blank" rel="noopener">FEDIAF, Nutritional Guidelines for Complete and Complementary Pet Food for Cats and Dogs, 2024</a></li>' +
'<li><a href="https://europeanpetfood.org/wp-content/uploads/2022/03/Updated-Nutritional-Guidelines.pdf" target="_blank" rel="noopener">FEDIAF, Nutritional Guidelines (version mise à jour)</a></li>' +
'<li><a href="https://www.ivh-online.de/fileadmin/ivh/user_upload/Branchenleitlinien/FEDIAF_Nutritional_Guidelines_2020_20200917.pdf" target="_blank" rel="noopener">FEDIAF, Nutritional Guidelines, septembre 2020</a></li>' +
'<li><a href="https://www.aaha.org/wp-content/uploads/globalassets/02-guidelines/weight-management/2014-AAHA-Weight-Management-Guidelines-for-Dogs-and-Cats" target="_blank" rel="noopener">AAHA, Weight Management Guidelines for Dogs and Cats, 2014 (version PDF)</a></li>' +
'<li><a href="https://jaaha.kglmeridian.com/view/journals/aaha/50/1/article-p1.xml" target="_blank" rel="noopener">AAHA, Weight Management Guidelines for Dogs and Cats, Journal of the American Animal Hospital Association, 2014</a></li>' +
'<li><a href="https://www.aaha.org/trends-magazine/publications/nutritional-guidelines/" target="_blank" rel="noopener">AAHA, Nutrition and Weight Management Guidelines for Dogs and Cats, synthèse 2021</a></li>' +
'<li><a href="https://dumas.ccsd.cnrs.fr/dumas-04981675v1/file/A-2018-101.pdf" target="_blank" rel="noopener">Thèse vétérinaire sur l’application de rationnement Smart-Nutrition.Vet, Dumas</a></li>' +
'<li><a href="https://www2.vetagro-sup.fr/bib/fondoc/th_sout/th_pdf/2008lyon093.pdf" target="_blank" rel="noopener">Thèse de l’École nationale vétérinaire de Lyon, 2008</a></li>' +
'<li><a href="https://theses.vet-alfort.fr/telecharger.php?id=946" target="_blank" rel="noopener">Thèse de l’École nationale vétérinaire d’Alfort, 2006</a></li>' +
'<li><a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC5672309/" target="_blank" rel="noopener">Kawauchi et al., Effect of dietary protein intake on the body composition and metabolic parameters of neutered dogs, Journal of Nutritional Science, 2017</a></li>' +
'</ul>'
};
export default article;