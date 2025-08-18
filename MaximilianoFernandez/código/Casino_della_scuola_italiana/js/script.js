
    const productData = {
        // --- BEBESTIBLES ---
        'agua-con-sin-gas': {
            name: 'Agua con/sin Gas',
            price: '$1.000',
            description: 'Botella de agua mineral, disponible con o sin gas. La hidratación perfecta para tu día.',
            image: 'img2/agua-con-sin-gas.webp'
        },
        'agua_con_sabor': {
            name: 'Agua Saborizada',
            price: '$1.200',
            description: 'Agua ligeramente saborizada. Consulta por los sabores disponibles: manzana, pera, piña, y más.',
            image: 'img2/agua_con_sabor.webp'
        },
        'gatorade': {
            name: 'Gatorade',
            price: '$2.000',
            description: 'Bebida isotónica para reponer energías después de la actividad física. Varios sabores disponibles.',
            image: 'img2/gatorade.webp'
        },
        'bebidas': {
            name: 'Bebidas',
            price: '$800',
            description: 'Lata de bebida de 350cc. Consulta por los sabores disponibles: Coca-Cola, Fanta, Sprite y más.',
            image: 'img2/bebidas.webp'
        },
        'jugo_caja': {
            name: 'Jugo en Caja',
            price: '$500',
            description: 'Práctico jugo individual en caja, ideal para la colación. Diferentes sabores.',
            image: 'img2/jugo.webp'
        },
        'leche': {
            name: 'Leche en Caja',
            price: '$600',
            description: 'Leche individual marca Colun, sabor chocolate, frutilla, vainilla y más. Perfecta para acompañar tus snacks.',
            image: 'img2/leche.webp'
        },
        'yogurt': {
            name: 'Yogurt y Derivados',
            price: 'entre los $500 - $1.000',
            description: 'Variedad de yogurts como el chocapic.',
            image: 'img2/yogurt.webp'
        },
        'Kapo': {
            name: 'Kapo y sabores',
            price: 'entre los $500 - $1.000',
            description: 'El clásico jugo Kapo en sus distintos sabores. ¡Ideal para la colación!',
            image: 'img2/kapo.webp'
        },

        // --- SNACKS ---
        'bolsa_frutos_secos': {
            name: 'Bolsa de Frutos Secos',
            price: '$500',
            description: 'Una porción saludable de maní, pasas y otros frutos secos para tener energía durante el día.',
            image: 'img2/bolsa_frutos_secos.webp'
        },
        'platano_deshidratados': {
            name: 'Bolsa de Plátanos Deshidratados',
            price: '$500',
            description: 'Chips de plátano deshidratado, un snack crujiente, dulce y natural en una práctica bolsita.',
            image: 'img2/platanos_deshidratados.webp'
        },
        'barra_cereal': {
            name: 'Barra de Cereal',
            price: '$500',
            description: 'Barras de cereal con avena y chispas de chocolate. El snack perfecto para llevar a todas partes.',
            image: 'img2/barra_cereal.webp'
        },
        'queque': {
            name: 'Queque de vainilla',
            price: '$500',
            description: 'Un trozo esponjoso de queque casero de vainilla, perfecto para acompañar un café o una leche.',
            image: 'img2/queque.webp'
        },
        'galletón': {
            name: 'Galletón de avena',
            price: '$600',
            description: 'Un galletón grande y contundente de avena con chispas de chocolate, horneado en casa.',
            image: 'img2/galletón.webp'
        },
        'pan_de_miga': {
            name: 'Pan de miga',
            price: '$1000',
            description: 'Sándwich de pan de miga. Pregunta por los rellenos del día: jamón-queso, ave-pimiento y más.',
            image: 'img2/pan_de_miga.webp'
        },
        
        // --- PASTELERÍA Y PIZZERÍA ---
        'pizza': {
            name: 'Pizza',
            price: 'entre los $1.000 - $1.200',
            description: 'Deliciosa pizza individual con queso y salsa de tomate. Disponible en tamaño chico y grande.',
            image: 'img2/pizza.webp'
        },
        'focaccia': {
            name: 'Trozo de Focaccia',
            price: '$1.000',
            description: 'Un sabroso trozo de focaccia recién horneada con aceite de oliva, sal de mar y romero.',
            image: 'img2/focaccia.webp'
        },
        'rollos_limon': {
            name: 'Rollos de Limón',
            price: '$1.000',
            description: 'Suaves y esponjosos rollos de masa dulce con un glaseado de limón. ¡Una delicia!',
            image: 'img2/rollos_limón.webp'
        },
        'mini_strudel': {
            name: 'Mini strudel de frambuesa',
            price: '$1.000',
            description: 'Un delicioso y crujiente mini strudel relleno de frambuesas frescas y un toque de canela.',
            image: 'img2/mini_strudel.webp'
        },
        'croissant': {
            name: 'Croissant',
            price: '$600',
            description: 'Clásico croissant de mantequilla, ligero y hojaldrado. Perfecto solo o para rellenar.',
            image: 'img2/croissant.webp'
        }
    };

    
    const modal = document.getElementById('productModal');
    const modalBody = document.getElementById('modalBody');
    const closeModalButton = document.getElementById('modalCloseButton');
    const productCards = document.querySelectorAll('.product-card');

    function openModal(productKey) {
        const product = productData[productKey];
        if (!product) {
            console.error("Producto no encontrado en productData:", productKey); 
            return;
        }
        modalBody.innerHTML = `
            <img src="${product.image}" alt="${product.name}">
            <h3>${product.name}</h3>
            <p>${product.description}</p>
            <p class="product-price">${product.price}</p>
        `;
        modal.classList.add('visible');
    }

    function closeModal() {
        modal.classList.remove('visible');
    }

    productCards.forEach(card => {
        card.addEventListener('click', () => {
            openModal(card.dataset.product);
        });
    });

    closeModalButton.addEventListener('click', closeModal);

    modal.addEventListener('click', (event) => {
        if (event.target === modal) {
            closeModal();
        }
    });
