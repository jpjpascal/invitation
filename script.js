
    const content = {
        mg: {
            title: "FANENTANANA HO FITSINJOVANA NY MPIARA-BELONA !",
            desc: "Ny fisoratanao anarana amin’ireto «Plateformes» roa ireto dia hanampy ahy mba HANAMPY ny hafa mba ho resy lahatra fa azo antenaina tokoa izy ireo mba hamaha amin’ny ampahany ny olan’ny tsy fananana asa sy fiakaran’ny vidim-piainanana !",
            extra: "Tadidio fa ny soa atao levenam-pankasitrahana !\nAry izay mitambatra no hery !\nKa ny erikerikin’ny harena no mampanefoefo raha manana faharetana !\nAza adino ny mandefa ny rohy mpanasanao rehefa vita ny fisoratanao anarana amin’ny fifandraisana:",
            wa: "Ity WhatsApp",
            sub: "Na ny mametraka ny fanontaniana izay mila valiny !",
            disclaimer: "ANAO IRERY IHANY NO TOMPON’ANDRAIKITRA AMIN’NY SAFIDY REHETRA IZAY ATAONAO !",
            wish: "Mirary ny soa sy ny tsara ho antsika rehetra !"
        },
        fr: {
            title: "UNE CAMPAGNE POUR PRENDRE SOINS DE NOS SEMBLABLE !",
            desc: "En vous inscrivant à ces deux plates-formes, permet de m’aider à AIDER les autres d’être convaincu qu’on peut y compter pour résoudre partiellement le soucis causé par le chômage et l’inflation de la vie !",
            extra: "Le bien entrepris aux autres est une bonification à soi-même !\nEt l’union fait la force !\nLa bruine des clopinettes engendrent des oseilles si la patience est là !\nN’oubliez pas d’envoyer vos liens d’invitation, une fois que vous serez inscris ! Avec le contact suivant:",
            wa: "Voici WhatsApp",
            sub: "Ou posez des questions qui exigent des réponses !",            
            disclaimer: "VOUS ETES SEUL RESPONSABLE DE TOUT LE CHOIX QUE VOUS FAITES !",
            wish: "Nous souhaitons les meilleurs pour nous tous !"
        },
        en: {
            title: "A CAMPAIGN TO CARE FOR OUR FELLOW HUMAN BEINGS !",
            desc: "By registering on these two platforms, you can help me to HELP others and to be convinced that they can be relied upon to partially resolve the problems caused by unemployment and the inflation of living costs !",
            extra: "Doing good for others is an improvement for oneself !\nAnd there is strenghth in unity !\nThe drizzle of pennies will generate wealth if patience is there !\nDon’t forget to send your invitation links once you’ve registered ! With the following contact:",
            wa: "Here by WhatsApp",
            sub: "Or ask questions that require answers !",            
            disclaimer: "YOU ARE SOLELY RESPONSIBLE FOR EVERY CHOICE YOU MAKE !",
            wish: "We wish the best for all of us !"
        }
    };

    function setLang(lang) {
        document.getElementById('title').innerText = content[lang].title;
        document.getElementById('desc').innerText = content[lang].desc;
        document.getElementById('extra-text').innerText = content[lang].extra;
        document.getElementById('wa-text').innerText = content[lang].wa;
        document.getElementById('sub-info').innerText = content[lang].sub;
        document.getElementById('disclaimer').innerText = content[lang].disclaimer;
        document.getElementById('wish').innerText = content[lang].wish;
        document.getElementById('wa-text').innerText = content[lang].wa;        
        
        document.querySelectorAll('.flag-btn').forEach(btn => btn.classList.remove('active'));
        document.getElementById('btn-' + lang).classList.add('active');
        document.documentElement.lang = lang;
    }
