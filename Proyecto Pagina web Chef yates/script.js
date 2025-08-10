document.addEventListener('DOMContentLoaded', function() {

    const translations = {
        es: {
            navHome: "Inicio",
            navAbout: "Sobre Mí",
            navServices: "Servicios",
            navGallery: "Galería",
            navContact: "Contacto",
            navLanguage: "Idioma",
            heroTitle: "Kristian Troncoso: Experiencias Culinarias de Lujo sin Límites",
            heroSubtitle: "Transformando cada momento en una aventura gastronómica inolvidable.",
            aboutTitle: "Kristian Ariel Troncoso, Chef Privado",
            aboutP1: "Con más de 20 años de experiencia recorriendo las cocinas más prestigiosas, mi trayectoria es un viaje de pasión por la alta cocina. Mi formación en nutrición, dietética y herboristería me permite crear platos que son tanto una delicia para el paladar como un bálsamo para el cuerpo.",
            aboutP2: "Me especializo en una cocina mediterránea moderna y holística, donde cada ingrediente es seleccionado por su calidad y frescura. Mi filosofía culinaria fusiona sabor y bienestar, diseñando menús a medida que superan expectativas y crean recuerdos imborrables, ya sea en la cubierta de un yate, la intimidad de una villa o en un evento exclusivo.",
            aboutCTA: "Contáctame para una Propuesta",
            experienceTitle: "Mi Trabajo a Bordo",
            experienceCTA: "Ver Galería Completa",
            testimonialsTitle: "Lo que dicen mis clientes",
            testimonial1Text: `"La comida de Kristian fue el punto culminante de nuestro viaje por el Mediterráneo. Cada plato era una sorpresa deliciosa. ¡Absolutamente increíble!"`,
            testimonial1Author: "- Sra. Evelyn Reed, M/Y Serenity",
            testimonial2Text: `"Como alguien con requisitos dietéticos estrictos, a menudo me conformo con opciones sencillas. Kristian creó un menú gourmet sin gluten que superó todas mis expectativas."`,
            testimonial2Author: "- Sr. James Foster, M/Y Odyssey",
            testimonial3Text: `"La profesionalidad y creatividad del Chef Kristian son inigualables. Organizó una cena de cumpleaños para 12 personas que fue simplemente perfecta."`,
            testimonial3Author: "- Familia Dubois, M/Y Le Rêve",
            footerText: "© 2024 Yacht Chef Profesional. Todos los derechos reservados.",
            servicesHeader: "Servicios a Medida para Clientes Exclusivos",
            servicesSubheader: "Soluciones culinarias a medida para una experiencia de lujo inigualable.",
            service1Title: "Chef Privado en Yates y Villas",
            service1Desc: "Servicio exclusivo a bordo de yates y en villas de lujo, con especial enfoque en Ibiza y Barcelona. Disfrute de una gastronomía excepcional durante su estancia.",
            service2Title: "Eventos Especiales y Retiros",
            service2Desc: "Cocina para eventos especiales, desde grandes grupos hasta retiros de yoga y bienestar, creando experiencias culinarias que complementan cada ocasión.",
            service3Title: "Chef Personal para Viajes",
            service3Desc: "Acompañamiento en viajes de negocios o placer, garantizando una cocina de primer nivel y adaptada a sus necesidades en cualquier parte del mundo.",
            service4Title: "Planificación de Menús Saludables",
            service4Desc: "Diseño de menús personalizados con un enfoque saludable y holístico, basados en mi formación en nutrición para alinear sabor y bienestar.",
            galleryHeader: "Galería de Experiencias",
            gallerySubheader: "Un vistazo a mi mundo culinario en alta mar y más allá.",
            carousel1Title: "Platillos con Precisión",
            carousel1Desc: "Cada detalle cuenta en la alta cocina a bordo.",
            carousel2Title: "Sabores del Océano",
            carousel2Desc: "Ingredientes frescos para una experiencia inolvidable al atardecer.",
            carousel3Title: "Servicio Exclusivo",
            carousel3Desc: "Creando momentos memorables para los invitados.",
            contactHeader: "Contácteme",
            contactSubheader: "Listo para planificar su próxima experiencia culinaria. Hablemos.",
            formTitle: "Envíeme un Mensaje",
            formName: "Nombre Completo",
            formEmail: "Correo Electrónico",
            formDetails: "Detalles del Yate / Evento",
            formDetailsPlaceholder: "Ej: Nombre del yate, fechas, número de invitados",
            formMessage: "Mensaje",
            formSubmit: "Enviar Consulta",
            contactInfoTitle: "Información de Contacto",
            contactInfoPhone: "+34 722 292 464",
            contactInfoEmail: "kristiantroncoso@gmail.com",
            contactInfoLocation: "Disponible a nivel mundial",
            contactInfoDesc: "Mi base de operaciones varía según la temporada, desde el Mediterráneo hasta el Caribe. No dude en contactarme para consultar mi disponibilidad y ubicación actual.",
        },
        en: {
            navHome: "Home",
            navAbout: "About Me",
            navServices: "Services",
            navGallery: "Gallery",
            navContact: "Contact",
            navLanguage: "Language",
            heroTitle: "Kristian Troncoso: Luxury Culinary Experiences Without Limits",
            heroSubtitle: "Transforming every moment into an unforgettable gastronomic adventure.",
            aboutTitle: "Kristian Ariel Troncoso, Private Chef",
            aboutP1: "With over 20 years of experience in the most prestigious kitchens, my career is a journey of passion for haute cuisine. My training in nutrition, dietetics, and herbalism allows me to create dishes that are both a delight to the palate and a balm for the body.",
            aboutP2: "I specialize in a modern and holistic Mediterranean cuisine, where each ingredient is selected for its quality and freshness. My culinary philosophy merges flavor and well-being, designing bespoke menus that exceed expectations and create lasting memories, whether on the deck of a yacht, the privacy of a villa, or at an exclusive event.",
            aboutCTA: "Contact Me for a Proposal",
            experienceTitle: "My Work Onboard",
            experienceCTA: "View Full Gallery",
            testimonialsTitle: "What My Clients Say",
            testimonial1Text: `"Kristian's food was the highlight of our Mediterranean trip. Every dish was a delicious surprise. Absolutely incredible!"`,
            testimonial1Author: "- Mrs. Evelyn Reed, M/Y Serenity",
            testimonial2Text: `"As someone with strict dietary requirements, I often settle for simple options. Kristian created a gourmet gluten-free menu that surpassed all my expectations."`,
            testimonial2Author: "- Mr. James Foster, M/Y Odyssey",
            testimonial3Text: `"Chef Kristian's professionalism and creativity are unmatched. He organized a birthday dinner for 12 people that was simply perfect."`,
            testimonial3Author: "- Dubois Family, M/Y Le Rêve",
            footerText: "© 2024 Professional Yacht Chef. All rights reserved.",
            servicesHeader: "Tailored Services for Exclusive Clients",
            servicesSubheader: "Custom culinary solutions for an unparalleled luxury experience.",
            service1Title: "Private Chef on Yachts and Villas",
            service1Desc: "Exclusive service aboard yachts and in luxury villas, with a special focus on Ibiza and Barcelona. Enjoy exceptional gastronomy during your stay.",
            service2Title: "Special Events and Retreats",
            service2Desc: "Catering for special events, from large groups to yoga and wellness retreats, creating culinary experiences that complement every occasion.",
            service3Title: "Personal Chef for Travel",
            service3Desc: "Accompanying you on business or leisure trips, ensuring top-tier cuisine adapted to your needs anywhere in the world.",
            service4Title: "Healthy Menu Planning",
            service4Desc: "Design of personalized menus with a healthy and holistic approach, based on my nutrition training to align flavor and well-being.",
            galleryHeader: "Gallery of Experiences",
            gallerySubheader: "A glimpse into my culinary world on the high seas and beyond.",
            carousel1Title: "Dishes with Precision",
            carousel1Desc: "Every detail counts in haute cuisine on board.",
            carousel2Title: "Flavors of the Ocean",
            carousel2Desc: "Fresh ingredients for an unforgettable sunset experience.",
            carousel3Title: "Exclusive Service",
            carousel3Desc: "Creating memorable moments for guests.",
            contactHeader: "Contact Me",
            contactSubheader: "Ready to plan your next culinary experience. Let's talk.",
            formTitle: "Send Me a Message",
            formName: "Full Name",
            formEmail: "Email Address",
            formDetails: "Yacht / Event Details",
            formDetailsPlaceholder: "E.g.: Yacht name, dates, number of guests",
            formMessage: "Message",
            formSubmit: "Send Inquiry",
            contactInfoTitle: "Contact Information",
            contactInfoPhone: "+34 722 292 464",
            contactInfoEmail: "kristiantroncoso@gmail.com",
            contactInfoLocation: "Available worldwide",
            contactInfoDesc: "My base of operations varies by season, from the Mediterranean to the Caribbean. Feel free to contact me to check my current availability and location.",
        },
        de: {
            navHome: "Startseite",
            navAbout: "Über Mich",
            navServices: "Dienstleistungen",
            navGallery: "Galerie",
            navContact: "Kontakt",
            navLanguage: "Sprache",
            heroTitle: "Kristian Troncoso: Luxuriöse Kulinarische Erlebnisse ohne Grenzen",
            heroSubtitle: "Jeden Moment in ein unvergessliches gastronomisches Abenteuer verwandeln.",
            aboutTitle: "Kristian Ariel Troncoso, Privatkoch",
            aboutP1: "Mit über 20 Jahren Erfahrung in den renommiertesten Küchen ist meine Karriere eine Reise der Leidenschaft für die Haute Cuisine. Meine Ausbildung in Ernährung, Diätetik und Kräuterkunde ermöglicht es mir, Gerichte zu kreieren, die sowohl den Gaumen erfreuen als auch Balsam für den Körper sind.",
            aboutP2: "Ich bin auf eine moderne und ganzheitliche mediterrane Küche spezialisiert, bei der jede Zutat nach ihrer Qualität und Frische ausgewählt wird. Meine kulinarische Philosophie verbindet Geschmack und Wohlbefinden und entwirft maßgeschneiderte Menüs, die Erwartungen übertreffen und unvergessliche Erinnerungen schaffen, sei es auf dem Deck einer Yacht, in der Privatsphäre einer Villa oder bei einer exklusiven Veranstaltung.",
            aboutCTA: "Kontaktieren Sie mich für ein Angebot",
            experienceTitle: "Meine Arbeit an Bord",
            experienceCTA: "Vollständige Galerie ansehen",
            testimonialsTitle: "Was meine Kunden sagen",
            testimonial1Text: `"Kristians Essen war der Höhepunkt unserer Mittelmeerreise. Jedes Gericht war eine köstliche Überraschung. Absolut unglaublich!"`,
            testimonial1Author: "- Frau Evelyn Reed, M/Y Serenity",
            testimonial2Text: `"Als jemand mit strengen diätetischen Anforderungen gebe ich mich oft mit einfachen Optionen zufrieden. Kristian hat ein glutenfreies Gourmet-Menü kreiert, das alle meine Erwartungen übertroffen hat."`,
            testimonial2Author: "- Herr James Foster, M/Y Odyssey",
            testimonial3Text: `"Die Professionalität und Kreativität von Chef Kristian sind unübertroffen. Er organisierte ein Geburtstagsessen für 12 Personen, das einfach perfekt war."`,
            testimonial3Author: "- Familie Dubois, M/Y Le Rêve",
            footerText: "© 2024 Professioneller Yachtkoch. Alle Rechte vorbehalten.",
            servicesHeader: "Maßgeschneiderte Dienstleistungen für exklusive Kunden",
            servicesSubheader: "Individuelle kulinarische Lösungen für ein unvergleichliches Luxuserlebnis.",
            service1Title: "Privatkoch auf Yachten und in Villen",
            service1Desc: "Exklusiver Service an Bord von Yachten und in Luxusvillen mit besonderem Fokus auf Ibiza und Barcelona. Genießen Sie während Ihres Aufenthalts eine außergewöhnliche Gastronomie.",
            service2Title: "Besondere Anlässe und Retreats",
            service2Desc: "Catering für besondere Anlässe, von großen Gruppen bis hin zu Yoga- und Wellness-Retreats, um kulinarische Erlebnisse zu schaffen, die jeden Anlass ergänzen.",
            service3Title: "Persönlicher Koch für Reisen",
            service3Desc: "Begleitung auf Geschäfts- oder Urlaubsreisen, um erstklassige Küche zu gewährleisten, die an Ihre Bedürfnisse überall auf der Welt angepasst ist.",
            service4Title: "Planung gesunder Menüs",
            service4Desc: "Gestaltung personalisierter Menüs mit einem gesunden und ganzheitlichen Ansatz, basierend auf meiner Ausbildung in Ernährung, um Geschmack und Wohlbefinden in Einklang zu bringen.",
            galleryHeader: "Galerie der Erlebnisse",
            gallerySubheader: "Ein Einblick in meine kulinarische Welt auf hoher See und darüber hinaus.",
            carousel1Title: "Gerichte mit Präzision",
            carousel1Desc: "Jedes Detail zählt in der Haute Cuisine an Bord.",
            carousel2Title: "Aromen des Ozeans",
            carousel2Desc: "Frische Zutaten für ein unvergessliches Sonnenuntergangserlebnis.",
            carousel3Title: "Exklusiver Service",
            carousel3Desc: "Unvergessliche Momente für die Gäste schaffen.",
            contactHeader: "Kontaktieren Sie mich",
            contactSubheader: "Bereit, Ihr nächstes kulinarisches Erlebnis zu planen. Lassen Sie uns reden.",
            formTitle: "Senden Sie mir eine Nachricht",
            formName: "Vollständiger Name",
            formEmail: "E-Mail-Adresse",
            formDetails: "Yacht- / Veranstaltungsdetails",
            formDetailsPlaceholder: "Z.B.: Name der Yacht, Daten, Anzahl der Gäste",
            formMessage: "Nachricht",
            formSubmit: "Anfrage senden",
            contactInfoTitle: "Kontaktinformationen",
            contactInfoPhone: "+34 722 292 464",
            contactInfoEmail: "kristiantroncoso@gmail.com",
            contactInfoLocation: "Weltweit verfügbar",
            contactInfoDesc: "Meine Operationsbasis variiert je nach Saison, vom Mittelmeer bis zur Karibik. Kontaktieren Sie mich gerne, um meine aktuelle Verfügbarkeit und meinen Standort zu erfragen.",
        },
        fr: {
            navHome: "Accueil",
            navAbout: "À Propos",
            navServices: "Services",
            navGallery: "Galerie",
            navContact: "Contact",
            navLanguage: "Langue",
            heroTitle: "Kristian Troncoso : Expériences Culinaires de Luxe sans Limites",
            heroSubtitle: "Transformer chaque moment en une aventure gastronomique inoubliable.",
            aboutTitle: "Kristian Ariel Troncoso, Chef Privé",
            aboutP1: "Avec plus de 20 ans d'expérience dans les cuisines les plus prestigieuses, ma carrière est un voyage de passion pour la haute cuisine. Ma formation en nutrition, diététique et herboristerie me permet de créer des plats qui sont à la fois un délice pour le palais et un baume pour le corps.",
            aboutP2: "Je me spécialise dans une cuisine méditerranéenne moderne et holistique, où chaque ingrédient est sélectionné pour sa qualité et sa fraîcheur. Ma philosophie culinaria fusionne saveur et bien-être, en concevant des menus sur mesure qui dépassent les attentes et créent des souvenirs impérissables, que ce soit sur le pont d'un yacht, dans l'intimité d'une villa ou lors d'un événement exclusif.",
            aboutCTA: "Contactez-moi pour une Proposition",
            experienceTitle: "Mon Travail à Bord",
            experienceCTA: "Voir la Galerie Complète",
            testimonialsTitle: "Ce que disent mes clients",
            testimonial1Text: `"La cuisine de Kristian a été le point culminant de notre voyage en Méditerranée. Chaque plat était une délicieuse surprise. Absolument incroyable !"`,
            testimonial1Author: "- Mme Evelyn Reed, M/Y Serenity",
            testimonial2Text: `"En tant que personne ayant des exigences alimentaires strictes, je me contente souvent d'options simples. Kristian a créé un menu gastronomique sans gluten qui a dépassé toutes mes attentes."`,
            testimonial2Author: "- M. James Foster, M/Y Odyssey",
            testimonial3Text: `"Le professionnalisme et la créativité du Chef Kristian sont inégalés. Il a organisé un dîner d'anniversaire pour 12 personnes qui était tout simplement parfait."`,
            testimonial3Author: "- Famille Dubois, M/Y Le Rêve",
            footerText: "© 2024 Chef de Yacht Professionnel. Tous droits réservés.",
            servicesHeader: "Services sur Mesure pour Clients Exclusifs",
            servicesSubheader: "Solutions culinaires personnalisées pour une expérience de luxe inégalée.",
            service1Title: "Chef Privé sur Yachts et Villas",
            service1Desc: "Service exclusif à bord de yachts et dans des villas de luxe, avec un accent particulier sur Ibiza et Barcelone. Profitez d'une gastronomie exceptionnelle pendant votre séjour.",
            service2Title: "Événements Spéciaux et Retraites",
            service2Desc: "Cuisine pour des événements spéciaux, des grands groupes aux retraites de yoga et de bien-être, créant des expériences culinaires qui complètent chaque occasion.",
            service3Title: "Chef Personnel pour Voyages",
            service3Desc: "Accompagnamento lors de voyages d'affaires ou de loisirs, garantissant une cuisine de premier ordre et adaptée à vos besoins partout dans le monde.",
            service4Title: "Planification de Menus Sains",
            service4Desc: "Conception de menus personnalisés avec une approche saine et holistique, basée sur ma formation en nutrition pour allier saveur et bien-être.",
            galleryHeader: "Galerie d'Expériences",
            gallerySubheader: "Un aperçu de mon univers culinaire en haute mer et au-delà.",
            carousel1Title: "Plats avec Précision",
            carousel1Desc: "Chaque détail compte dans la haute cuisine à bord.",
            carousel2Title: "Saveurs de l'Océan",
            carousel2Desc: "Des ingrédients frais pour une expérience inoubliable au coucher du soleil.",
            carousel3Title: "Service Exclusif",
            carousel3Desc: "Créer des moments mémorables pour les invités.",
            contactHeader: "Contattami",
            contactSubheader: "Pronto a pianificare la tua prossima esperienza culinaria. Parliamone.",
            formTitle: "Inviami un Messaggio",
            formName: "Nome Completo",
            formEmail: "Indirizzo Email",
            formDetails: "Dettagli Yacht / Evento",
            formDetailsPlaceholder: "Es: Nome dello yacht, date, numero di ospiti",
            formMessage: "Messaggio",
            formSubmit: "Invia Richiesta",
            contactInfoTitle: "Informazioni di Contatto",
            contactInfoPhone: "+34 722 292 464",
            contactInfoEmail: "kristiantroncoso@gmail.com",
            contactInfoLocation: "Disponibile in tutto il mondo",
            contactInfoDesc: "La mia base operativa varia a seconda della stagione, dal Mediterraneo ai Caraibi. Non esitare a contattarmi per verificare la mia attuale disponibilità e posizione.",
        },
        it: {
            navHome: "Home",
            navAbout: "Chi Sono",
            navServices: "Servizi",
            navGallery: "Galleria",
            navContact: "Contatto",
            navLanguage: "Lingua",
            heroTitle: "Kristian Troncoso: Esperienze Culinarie di Lusso Senza Limiti",
            heroSubtitle: "Trasformando ogni momento in un'indimenticabile avventura gastronomica.",
            aboutTitle: "Kristian Ariel Troncoso, Chef Privato",
            aboutP1: "Con oltre 20 anni di esperienza nelle cucine più prestigiose, la mia carriera è un viaggio di passione per l'alta cucina. La mia formazione in nutrizione, dietetica ed erboristeria mi permette di creare piatti che sono sia una delizia per il palato che un balsamo per il corpo.",
            aboutP2: "Sono specializzato in una cucina mediterranea moderna e olistica, dove ogni ingrediente è selezionato per la sua qualità e freschezza. La mia filosofia culinaria fonde sapore e benessere, progettando menù su misura che superano le aspettative e creano ricordi indelebili, sia sul ponte di uno yacht, nell'intimità di una villa o in un evento esclusivo.",
            aboutCTA: "Contattami per una Proposta",
            experienceTitle: "Il Mio Lavoro a Bordo",
            experienceCTA: "Vedi Galleria Completa",
            testimonialsTitle: "Cosa Dicono i Miei Clienti",
            testimonial1Text: `"Il cibo di Kristian è stato il momento clou del nostro viaggio nel Mediterraneo. Ogni piatto era una deliziosa sorpresa. Assolutamente incredibile!"`,
            testimonial1Author: "- Sig.ra Evelyn Reed, M/Y Serenity",
            testimonial2Text: `"Come persona con rigide esigenze dietetiche, spesso mi accontento di opzioni semplici. Kristian ha creato un menù gourmet senza glutine che ha superato tutte le mie aspettative."`,
            testimonial2Author: "- Sig. James Foster, M/Y Odyssey",
            testimonial3Text: `"La professionalità e la creatività dello Chef Kristian sono ineguagliabili. Ha organizzato una cena di compleanno per 12 persone che è stata semplicemente perfetta."`,
            testimonial3Author: "- Famiglia Dubois, M/Y Le Rêve",
            footerText: "© 2024 Yacht Chef Professionista. Tutti i diritti riservati.",
            servicesHeader: "Servizi su Misura per Clienti Esclusivi",
            servicesSubheader: "Soluzioni culinarie personalizzate per un'esperienza di lusso senza pari.",
            service1Title: "Chef Privato su Yacht e Ville",
            service1Desc: "Servizio esclusivo a bordo di yacht e in ville di lusso, con un focus speciale su Ibiza e Barcellona. Goditi una gastronomia eccezionale durante il tuo soggiorno.",
            service2Title: "Eventi Speciali e Ritiri",
            service2Desc: "Cucina per eventi speciali, da grandi gruppi a ritiri di yoga e benessere, creando esperienze culinarie che completano ogni occasione.",
            service3Title: "Chef Personale per Viaggi",
            service3Desc: "Accompagnamento in viaggi di lavoro o di piacere, garantendo una cucina di primo livello e adattata alle tue esigenze in qualsiasi parte del mondo.",
            service4Title: "Pianificazione di Menù Salutari",
            service4Desc: "Progettazione di menù personalizzati con un approccio sano e olistico, basati sulla mia formazione in nutrizione per allineare sapore e benessere.",
            galleryHeader: "Galleria di Esperienze",
            gallerySubheader: "Uno sguardo al mio mondo culinario in alto mare e oltre.",
            carousel1Title: "Piatti con Precisione",
            carousel1Desc: "Ogni dettaglio conta nell'alta cucina a bordo.",
            carousel2Title: "Sapori dell'Oceano",
            carousel2Desc: "Ingredienti freschi per un'esperienza indimenticabile al tramonto.",
            carousel3Title: "Servizio Esclusivo",
            carousel3Desc: "Creare momenti memorabili per gli ospiti.",
            contactHeader: "Contattami",
            contactSubheader: "Pronto a pianificare la tua prossima esperienza culinaria. Parliamone.",
            formTitle: "Inviami un Messaggio",
            formName: "Nome Completo",
            formEmail: "Indirizzo Email",
            formDetails: "Dettagli Yacht / Evento",
            formDetailsPlaceholder: "Es: Nome dello yacht, date, numero di ospiti",
            formMessage: "Messaggio",
            formSubmit: "Invia Richiesta",
            contactInfoTitle: "Informazioni di Contatto",
            contactInfoPhone: "+34 722 292 464",
            contactInfoEmail: "kristiantroncoso@gmail.com",
            contactInfoLocation: "Disponibile in tutto il mondo",
            contactInfoDesc: "La mia base operativa varia a seconda della stagione, dal Mediterraneo ai Caraibi. Non esitare a contattarmi per verificare la mia attuale disponibilità e posizione.",
        }
    };

    // Función para animar el cambio de contenido
    const fadeOutElement = (element, callback) => {
        element.style.transition = 'opacity 0.3s ease';
        element.style.opacity = '0';
        setTimeout(callback, 300);
    };

    const fadeInElement = (element) => {
        element.style.transition = 'opacity 0.3s ease';
        element.style.opacity = '1';
    };

    // Función para actualizar la interfaz de usuario con las traducciones
    const updateUI = (lang) => {
        const elements = document.querySelectorAll('[data-key]');
        let elementsToUpdate = [];

        // Primero, recolectamos todos los elementos que necesitan actualización
        elements.forEach(elem => {
            const key = elem.getAttribute('data-key');
            if (translations[lang] && translations[lang][key]) {
                elementsToUpdate.push({ elem, key });
            }
        });

        // Luego, animamos la salida del contenido actual
        if (elementsToUpdate.length > 0) {
            // Deshabilitamos los botones de idioma durante la transición
            document.querySelectorAll('.lang-switcher').forEach(btn => {
                btn.style.pointerEvents = 'none';
            });

            // Animación de fade out
            elementsToUpdate.forEach(({ elem }) => {
                fadeOutElement(elem, () => {
                    // Actualizamos el contenido
                    elementsToUpdate.forEach(({ elem, key }) => {
                        if (elem.tagName === 'INPUT' && elem.hasAttribute('placeholder')) {
                            elem.placeholder = translations[lang][key];
                        } else if (elem.tagName === 'INPUT' || elem.tagName === 'TEXTAREA') {
                            elem.value = translations[lang][key];
                        } else {
                            elem.textContent = translations[lang][key];
                        }
                    });

                    // Animación de fade in
                    elementsToUpdate.forEach(({ elem }) => {
                        fadeInElement(elem);
                    });

                    // Volvemos a habilitar los botones de idioma
                    document.querySelectorAll('.lang-switcher').forEach(btn => {
                        btn.style.pointerEvents = 'auto';
                    });
                });
            });
        }
    };

    // Función principal para cambiar el idioma
    const setLanguage = (lang) => {
        if (!translations[lang]) return; // Si el idioma no existe, salir

        // Actualizar la clase activa en las banderas
        document.querySelectorAll('.lang-flag').forEach(flag => {
            flag.classList.remove('active');
            if (flag.id === `flag-${lang}`) {
                flag.classList.add('active');
            }
        });

        // Actualizar el atributo lang del documento
        document.documentElement.lang = lang;
        
        // Guardar la preferencia de idioma
        localStorage.setItem('language', lang);
        
        // Actualizar la interfaz de usuario con las traducciones
        updateUI(lang);

        // Desplazamiento suave al principio de la página
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    };

    // Configurar los event listeners para los interruptores de idioma
    document.querySelectorAll('.lang-switcher').forEach(switcher => {
        switcher.addEventListener('click', (e) => {
            e.preventDefault();
            const lang = switcher.getAttribute('data-lang');
            setLanguage(lang);
        });
    });

    // Cargar el idioma guardado o usar el predeterminado
    const savedLang = localStorage.getItem('language') || 'es';
    setLanguage(savedLang);

    // Asegurarse de que las banderas tengan el estado activo correcto al cargar
    document.addEventListener('DOMContentLoaded', () => {
        const currentLang = document.documentElement.lang || 'es';
        document.querySelectorAll('.lang-flag').forEach(flag => {
            flag.classList.remove('active');
            if (flag.id === `flag-${currentLang}`) {
                flag.classList.add('active');
            }
        });
    });

});