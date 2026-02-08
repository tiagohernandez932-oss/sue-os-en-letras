// script.js
document.addEventListener('DOMContentLoaded', function() {
    // Datos de libros con imágenes reales y descripciones
    const booksData = generateBooksData();
    const featuredBooks = getFeaturedBooks(booksData);
    
    // Estado de la aplicación
    const appState = {
        currentCategory: 'all',
        currentPage: 1,
        booksPerPage: 8,
        cart: [],
        comments: [
            {
                id: 1,
                author: 'María González',
                date: '15 de junio, 2023',
                content: 'Excelente selección de libros de fantasía. Encontré la trilogía completa que estaba buscando hace tiempo. El servicio de entrega fue impecable. ¡Muy recomendable!'
            },
            {
                id: 2,
                author: 'Carlos Ruiz',
                date: '10 de junio, 2023',
                content: 'El servicio de entrega fue rápido y los libros llegaron en perfecto estado. La atención al cliente es excepcional. Volveré a comprar sin duda.'
            },
            {
                id: 3,
                author: 'Ana López',
                date: '5 de junio, 2023',
                content: 'Como amante de la ciencia ficción, encontré títulos que no había visto en otras librerías. La calidad de los libros es excelente y los precios son justos.'
            }
        ]
    };
    
    // Elementos DOM principales
    const booksContainer = document.querySelector('.books-container');
    const featuredContainer = document.querySelector('.featured-books');
    const cartModal = document.getElementById('cart-modal');
    const cartItemsContainer = document.getElementById('cart-items');
    const cartCountElement = document.getElementById('cart-count');
    const cartTotalPriceElement = document.getElementById('cart-total-price');
    const commentForm = document.getElementById('comment-form');
    const existingCommentsContainer = document.querySelector('.existing-comments');
    
    // Inicialización
    initApp();
    
    function initApp() {
        renderBooks();
        renderFeaturedBooks();
        renderComments();
        setupEventListeners();
        updateCartDisplay();
    }
    
    // Generar datos de libros con imágenes reales y descripciones
    function generateBooksData() {
        const categories = [
            {
                key: 'fantasia',
                name: 'Fantasía',
                books: [
                    {id: 'fantasia-1', title: 'El Nombre del Viento', author: 'Patrick Rothfuss', price: 450, description: 'La historia de Kvothe, un personaje legendario, contada en primera persona. Una obra maestra de la fantasía épica que ha cautivado a millones de lectores en todo el mundo.', image: 'https://m.media-amazon.com/images/I/71xXl94THhL._AC_UF1000,1000_QL80_.jpg'},
                    {id: 'fantasia-2', title: 'Juego de Tronos', author: 'George R.R. Martin', price: 520, description: 'La primera entrega de la aclamada serie "Canción de Hielo y Fuego". Intrigas políticas, batallas épicas y personajes complejos en un mundo medieval fantástico.', image: 'https://http2.mlstatic.com/D_NQ_NP_682083-MLA99948248981_112025-O.webp'},
                    {id: 'fantasia-3', title: 'El Hobbit', author: 'J.R.R. Tolkien', price: 380, description: 'La aventura de Bilbo Bolsón, un hobbit que se embarca en un viaje inesperado con un grupo de enanos para recuperar un tesoro guardado por un dragón.', image: 'https://resources.sanborns.com.mx/imagenes-sanborns-ii/1200/9786070724145.jpg'},
                    {id: 'fantasia-4', title: 'Harry Potter y la Piedra Filosofal', author: 'J.K. Rowling', price: 420, description: 'El primer libro de la famosa serie sobre el joven mago Harry Potter, que descubre su herencia mágica y asiste a la escuela de Hogwarts.', image: 'https://resources.sanborns.com.mx/imagenes-sanborns-ii/1200/9786073832458_3.jpg'},
                    {id: 'fantasia-5', title: 'Las Crónicas de Narnia', author: 'C.S. Lewis', price: 390, description: 'La historia de cuatro hermanos que descubren un mundo mágico al otro lado de un armario, donde animales hablan y la magia es real.', image: 'https://http2.mlstatic.com/D_NQ_NP_623448-MLM76254125072_052024-O.webp'},
                    {id: 'fantasia-6', title: 'Cazadores de Sombras: Ciudad de Hueso', author: 'Cassandra Clare', price: 350, description: 'Clary Fray descubre que pertenece a una estirpe de cazadores de sombras, seres dedicados a liberar la tierra de demonios.', image: 'https://resources.sanborns.com.mx/imagenes-sanborns-ii/1200/9786070743115.jpg'},
                    {id: 'fantasia-7', title: 'Elantris', author: 'Brandon Sanderson', price: 480, description: 'Una ciudad otrora bella y mágica ahora maldita, y la princesa que debe desentrañar sus misterios para salvar a su pueblo.', image: 'https://pictures.abebooks.com/isbn/9789123988617-us.jpg'},
                    {id: 'fantasia-8', title: 'La Rueda del Tiempo: El Ojo del Mundo', author: 'Robert Jordan', price: 510, description: 'Una épica saga de fantasía que sigue a un grupo de jóvenes de un pueblo tranquilo que son arrastrados a eventos que cambiarán el mundo.', image: 'https://resources.sanborns.com.mx/imagenes-sanborns-ii/1200/9788445007006.jpg'},
                    {id: 'fantasia-9', title: 'Assassin\'s Apprentice', author: 'Robin Hobb', price: 460, description: 'La historia de Fitz, el hijo bastardo de un príncipe, entrenado como asesino para servir a la corona en el reino de los Seis Ducados.', image: 'https://http2.mlstatic.com/D_NQ_NP_736036-MLM43762004343_102020-O.webp'},
                    {id: 'fantasia-10', title: 'American Gods', author: 'Neil Gaiman', price: 440, description: 'Una guerra se acerca entre los dioses antiguos y los nuevos, y un exconvicto llamado Shadow se encuentra en medio del conflicto.', image: 'https://http2.mlstatic.com/D_958732-MLM75202315132_032024-C.jpg'},
                    {id: 'fantasia-11', title: 'El Señor de los Anillos', author: 'J.R.R. Tolkien', price: 650, description: 'La épica trilogía que sigue la búsqueda para destruir el Anillo Único y derrotar al Señor Oscuro Sauron.', image: 'https://resources.claroshop.com/imagenes-sanborns-ii/1200/9788445009598.jpg'},
                    {id: 'fantasia-12', title: 'La Historia Interminable', author: 'Michael Ende', price: 410, description: 'Un libro que cuenta la historia de un niño que lee un libro mágico que lo transporta al mundo de Fantasía.', image: 'https://resources.claroshop.com/medios-plazavip/mkt/65495339bd22a_9786073822626_3jpg.jpg?scale=500&qlty=75'},
                    {id: 'fantasia-13', title: 'El Último Deseo', author: 'Andrzej Sapkowski', price: 430, description: 'La primera colección de cuentos sobre Geralt de Rivia, un cazador de monstruos en un mundo de fantasía oscura.', image: 'https://http2.mlstatic.com/D_986567-MLM45630612620_042021-F.webp'},
                    {id: 'fantasia-14', title: 'Coraline', author: 'Neil Gaiman', price: 320, description: 'Una niña descubre una puerta secreta en su nueva casa que conduce a una versión alternativa de su vida, pero con oscuros secretos.', image: 'https://http2.mlstatic.com/D_NQ_NP_918885-MLM42408260483_062020-O.webps'},
                    {id: 'fantasia-15', title: 'Las Brujas', author: 'Roald Dahl', price: 290, description: 'Un niño y su abuela deben enfrentarse a una convención de brujas que planean convertir a todos los niños en ratones.', image: 'https://literalenlinea.com/wp-content/uploads/2023/09/las-brujas-9789585118843-1.jpg'},
                    {id: 'fantasia-16', title: 'Eragon', author: 'Christopher Paolini', price: 470, description: 'Un joven granjero encuentra un huevo de dragón que lo lleva a una aventura épica para derrotar a un rey tiránico.', image: 'https://http2.mlstatic.com/D_NQ_NP_985121-MLU75478761456_042024-O.webp'},
                    {id: 'fantasia-17', title: 'Mistborn: El Imperio Final', author: 'Brandon Sanderson', price: 490, description: 'En un mundo donde el Lord Legislador gobierna con puño de hierro, una banda de ladrones planea el mayor atraco de la historia.', image: 'https://imagedelivery.net/4fYuQyy-r8_rpBpcY7lH_A/falabellaCL/127698006_01/w=800,h=800'},
                    {id: 'fantasia-18', title: 'La Espada en la Piedra', author: 'T.H. White', price: 360, description: 'La historia del joven Arturo, futuro rey de Inglaterra, y su educación bajo la tutela del mago Merlín.', image: 'https://liberoamerica.wordpress.com/wp-content/uploads/2021/02/laespadaenlapiedra.jpg?w=600'},
                    {id: 'fantasia-19', title: 'La Reina Roja', author: 'Victoria Aveyard', price: 400, description: 'En un mundo dividido por el color de la sangre, una chica con sangre roja descubre que tiene poderes reservados a la élite de sangre plateada.', image: 'https://is1-ssl.mzstatic.com/image/thumb/Publication123/v4/6b/0d/6c/6b0d6cd1-5c5d-ccf7-f511-930d658bde3d/1027937539.jpg/1200x1200wz.jpg'}
                ]
            },
            {
                key: 'ciencia-ficcion',
                name: 'Ciencia Ficción',
                books: [
                    {id: 'ciencia-ficcion-1', title: 'Dune', author: 'Frank Herbert', price: 480, description: 'La épica historia de Paul Atreides y su destino en el planeta desértico de Arrakis, la única fuente de la especia melange.', image: 'https://resources.sanborns.com.mx/imagenes-sanborns-ii/1200/9788466363402_2.jpg?scale=500&qlty=75'},
                    {id: 'ciencia-ficcion-2', title: '1984', author: 'George Orwell', price: 350, description: 'Una distopía que explora la vigilancia totalitaria, la manipulación de la verdad y la pérdida de la libertad individual.', image: 'https://www.penguinlibros.com/es/1655260-medium_default/1984-edicion-definitiva-avalada-por-the-orwell-estate.jpg'},
                    {id: 'ciencia-ficcion-3', title: 'Fahrenheit 451', author: 'Ray Bradbury', price: 320, description: 'En un futuro donde los libros están prohibidos, un bombero encargado de quemarlos comienza a cuestionar su labor.', image: 'https://http2.mlstatic.com/D_764531-MLM45720689579_042021-C.jpg'},
                    {id: 'ciencia-ficcion-4', title: 'Un Mundo Feliz', author: 'Aldous Huxley', price: 370, description: 'Una visión futurista de una sociedad donde las personas son creadas y condicionadas para cumplir roles específicos.', image: 'https://librosdelnorte.com/14118-large_default/un-mundo-feliz.jpg'},
                    {id: 'ciencia-ficcion-5', title: 'Fundación', author: 'Isaac Asimov', price: 420, description: 'El psicohistoriador Hari Seldon predice la caída del Imperio Galáctico y establece un plan para preservar el conocimiento.', image: 'https://m.media-amazon.com/images/S/aplus-media-library-service-media/faf4e1cd-e3a2-4125-be84-369287f88387.__CR0,0,300,300_PT0_SX300_V1___.png'},
                    {id: 'ciencia-ficcion-6', title: 'El Juego de Ender', author: 'Orson Scott Card', price: 390, description: 'Un niño prodigio es entrenado en una escuela militar espacial para liderar la defensa de la Tierra contra una amenaza alienígena.', image: 'https://www.penguinlibros.com/es/4149362-medium_default/el-juego-de-ender-saga-de-ender-1.jpg'},
                    {id: 'ciencia-ficcion-7', title: 'Neuromante', author: 'William Gibson', price: 410, description: 'La novela que definió el género cyberpunk, siguiendo a un hacker que es contratado para un último y peligroso trabajo.', image: 'https://images-na.ssl-images-amazon.com/images/I/81ZE-kY+ynL._AC_UL600_SR600,600_.jpg'},
                    {id: 'ciencia-ficcion-8', title: 'Solaris', author: 'Stanislaw Lem', price: 380, description: 'Los tripulantes de una estación espacial orbitando el planeta Solaris experimentan apariciones de sus seres queridos fallecidos.', image: 'https://i.ebayimg.com/images/g/8kMAAeSwKJppLeBG/s-l1200.webp'},
                    {id: 'ciencia-ficcion-9', title: 'La Guía del Autoestopista Galáctico', author: 'Douglas Adams', price: 360, description: 'Una comedia de ciencia ficción que sigue las desventuras de Arthur Dent después de que la Tierra es destruida para construir una autopista espacial.', image: 'https://http2.mlstatic.com/D_787152-MLM51539741501_092022-C.jpg'},
                    {id: 'ciencia-ficcion-10', title: '¿Sueñan los Androides con Ovejas Eléctricas?', author: 'Philip K. Dick', price: 400, description: 'En un futuro post-apocalíptico, un cazador de recompensas debe "retirar" androides rebeldes que se hacen pasar por humanos.', image: 'https://resources.sanborns.com.mx/imagenes-sanborns-ii/1200/9786070762482.jpg'},
                    {id: 'ciencia-ficcion-11', title: 'Crónicas Marcianas', author: 'Ray Bradbury', price: 340, description: 'Una colección de relatos sobre la colonización de Marte y los conflictos entre los colonizadores terrestres y los marcianos.', image: 'https://resources.sanborns.com.mx/imagenes-sanborns-ii/1200/9786070761546.jpg?scale=500&qlty=75'},
                    {id: 'ciencia-ficcion-12', title: 'Yo, Robot', author: 'Isaac Asimov', price: 370, description: 'Una serie de relatos que exploran la relación entre humanos y robots, introduciendo las famosas Tres Leyes de la Robótica.', image: 'https://cdn.wallapop.com/images/10420/jc/al/__/c10420p1169507683/i5900053002.jpg?pictureSize=W800'},
                    {id: 'ciencia-ficcion-13', title: 'La Guerra de los Mundos', author: 'H.G. Wells', price: 310, description: 'La clásica invasión marciana a la Tierra, contada desde la perspectiva de un superviviente en la Inglaterra victoriana.', image: 'https://puntolectura.com/cdn/shop/files/mundos-Photoroom.jpg?v=1737736420'},
                    {id: 'ciencia-ficcion-14', title: 'Blade Runner', author: 'Philip K. Dick', price: 390, description: 'La novela en la que se basó la película homónima, explorando temas de identidad, memoria y humanidad en un futuro distópico.', image: 'https://i.etsystatic.com/35346682/r/il/949a0d/4114930755/il_fullxfull.4114930755_q6or.jpg'},
                    {id: 'ciencia-ficcion-15', title: 'La Máquina del Tiempo', author: 'H.G. Wells', price: 330, description: 'Un inventor viaja al año 802.701 y descubre una humanidad dividida en dos especies: los eloi y los morlocks.', image: 'https://gandhi.vtexassets.com/arquivos/ids/4158279/image.jpg?v=638443376087870000'},
                    {id: 'ciencia-ficcion-16', title: 'Cita con Rama', author: 'Arthur C. Clarke', price: 380, description: 'Una misteriosa nave cilíndrica de origen alienígena entra en el sistema solar, y una tripulación es enviada a investigarla.', image: 'https://http2.mlstatic.com/D_NQ_NP_998970-MLM105770846265_012026-O.webp'},
                    {id: 'ciencia-ficcion-17', title: 'El Hombre en el Castillo', author: 'Philip K. Dick', price: 410, description: 'Una historia alternativa donde las potencias del Eje ganaron la Segunda Guerra Mundial y dividieron Estados Unidos.', image: 'https://http2.mlstatic.com/D_NQ_NP_757242-MLM53713088682_022023-O.webp'},
                    {id: 'ciencia-ficcion-18', title: 'Snow Crash', author: 'Neal Stephenson', price: 430, description: 'Una sátira cyberpunk que sigue a un repartidor de pizza y hacker en un futuro donde la realidad virtual y el mundo real se mezclan.', image: 'https://http2.mlstatic.com/D_NQ_NP_951774-MLA80185148221_102024-O.webp'},
                    {id: 'ciencia-ficcion-19', title: 'Hyperion', author: 'Dan Simmons', price: 460, description: 'Siete peregrinos viajan al planeta Hyperion para encontrarse con el temible Shrike, cada uno con su propia historia que contar.', image: 'https://imagessl2.casadellibro.com/a/l/adic/mc/s5/34/9788466658034-2.webp'}
                ]
            },
            {
                key: 'romance',
                name: 'Romance',
                books: [
                    {id: 'romance-1', title: 'Orgullo y Prejuicio', author: 'Jane Austen', price: 280, description: 'La historia de Elizabeth Bennet y el señor Darcy, un clásico que explora las convenciones sociales, el amor y los malentendidos.', image: 'https://http2.mlstatic.com/D_NQ_NP_740928-MLM43609458767_092020-O.webp'},
                    {id: 'romance-2', title: 'Cumbres Borrascosas', author: 'Emily Brontë', price: 310, description: 'Una apasionada y oscura historia de amor entre Catherine Earnshaw y Heathcliff en los sombríos páramos de Yorkshire.', image: 'https://static.megustaleer.com/images/libros_650_x/PG57819.jpg'},
                    {id: 'romance-3', title: 'Jane Eyre', author: 'Charlotte Brontë', price: 300, description: 'La historia de una institutriz que se enamora de su empleador, el señor Rochester, revelando oscuros secretos en el proceso.', image: 'https://http2.mlstatic.com/D_NQ_NP_787057-MLM80625311942_112024-O.webp'},
                    {id: 'romance-4', title: 'Anna Karenina', author: 'León Tolstói', price: 450, description: 'La trágica historia de Anna Karenina, una mujer de la alta sociedad rusa que abandona a su familia por un amor prohibido.', image: 'https://http2.mlstatic.com/D_734425-MLM85282546107_052025-C.jpg'},
                    {id: 'romance-5', title: 'El Diario de Noa', author: 'Nicholas Sparks', price: 320, description: 'Una historia de amor que perdura a través del tiempo, contada a través de las cartas y recuerdos de una pareja separada por la guerra.', image: 'https://gw.alicdn.com/imgextra/TB1wNbJXYvpK1RjSZFqSuwXUVXa.jpg_540x540.jpg'},
                    {id: 'romance-6', title: 'Bajo la Misma Estrella', author: 'John Green', price: 340, description: 'La conmovedora historia de Hazel y Augustus, dos adolescentes con cáncer que se enamoran y buscan dar sentido a sus vidas.', image: 'https://resources.claroshop.com/medios-plazavip/t1/172254749697860731231981jpg'},
                    {id: 'romance-7', title: 'Emma', author: 'Jane Austen', price: 290, description: 'La historia de Emma Woodhouse, una joven rica y ociosa que se dedica a hacer de casamentera con resultados desastrosos.', image: 'https://www.gonvill.com.mx/imagenes/9786074/978607457814.JPG'},
                    {id: 'romance-8', title: 'Sentido y Sensibilidad', author: 'Jane Austen', price: 270, description: 'Las hermanas Dashwood, Elinor y Marianne, navegan por el amor y las expectativas sociales en la Inglaterra del siglo XIX.', image: 'https://librosdelnorte.com/18010-large_default/sentido-y-sensibilidad.jpg'},
                    {id: 'romance-9', title: 'Romeo y Julieta', author: 'William Shakespeare', price: 250, description: 'La trágica historia de dos jóvenes enamorados cuyas familias están enfrentadas en una antigua disputa en Verona.', image: 'https://acdn-us.mitiendanube.com/stores/002/355/687/products/romeo-y-julieta-2-1eccd4b6f2474ef6b616974765562862-1024-1024.webp'},
                    {id: 'romance-10', title: 'Lo Que el Viento se Llevó', author: 'Margaret Mitchell', price: 520, description: 'La épica historia de Scarlett O\'Hara durante la Guerra Civil estadounidense y su amor por Rhett Butler.', image: 'https://librosdelnorte.com/7881-large_default/lo-que-el-viento-se-llevo.jpg'},
                    {id: 'romance-11', title: 'El Amor en los Tiempos del Cólera', author: 'Gabriel García Márquez', price: 380, description: 'La historia de un amor que espera más de cincuenta años para consumarse, ambientada en el Caribe colombiano.', image: 'https://resources.sanborns.com.mx/imagenes-sanborns-ii/1200/9786070726675.jpg'},
                    {id: 'romance-12', title: 'Drácula', author: 'Bram Stoker', price: 330, description: 'Aunque principalmente de terror, contiene una poderosa historia de amor y sacrificio entre los personajes principales.', image: 'https://resources.sanborns.com.mx/imagenes-sanborns-ii/1200/9786073867115_3.jpg?scale=500&qlty=75'},
                    {id: 'romance-13', title: 'Los Puentes de Madison', author: 'Robert James Waller', price: 300, description: 'La historia de un amor de cuatro días entre una granjera y un fotógrafo que cambia sus vidas para siempre.', image: 'https://cloud10.todocoleccion.online/libros-segunda-mano-literatura/tc/2021/05/30/08/266344433_tcimg_69F2A58F.jpg'},
                    {id: 'romance-14', title: 'El Cuaderno de Maya', author: 'Isabel Allende', price: 360, description: 'La historia de una joven que debe reconstruir su vida después de una tragedia, encontrando el amor en el proceso.', image: 'https://ss365.liverpool.com.mx/xl/1127507399_2p.jpg'},
                    {id: 'romance-15', title: 'Persuasión', author: 'Jane Austen', price: 280, description: 'La historia de Anne Elliot, que ocho años después rechaza al hombre que amaba, se reencuentra con él y debe lidiar con sus sentimientos.', image: 'https://http2.mlstatic.com/D_NQ_NP_752460-MLU77961837939_072024-O.webp'},
                    {id: 'romance-16', title: 'El Retrato de Dorian Gray', author: 'Oscar Wilde', price: 310, description: 'Aunque trata temas de vanidad y moral, contiene elementos de amor y deseo que complican las relaciones entre los personajes.', image: 'https://acdn-us.mitiendanube.com/stores/002/388/399/products/whatsapp-image-2024-07-26-at-06-06-12-fda746eae9322518d917219966952519-640-0.webp'},
                    {id: 'romance-17', title: 'Mujercitas', author: 'Louisa May Alcott', price: 290, description: 'La historia de las hermanas March mientras crecen durante la Guerra Civil, explorando el amor familiar y romántico.', image: 'https://images.unsplash.com/photo-1589998059171-988d887df646?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80'},
                    {id: 'romance-18', title: 'La Dama de las Camelias', author: 'Alexandre Dumas (hijo)', price: 270, description: 'La trágica historia de amor entre un joven aristócrata y una cortesana en el París del siglo XIX.', image: 'https://images.unsplash.com/photo-1514894780887-121968d00567?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80'},
                    {id: 'romance-19', title: 'El Principito', author: 'Antoine de Saint-Exupéry', price: 260, description: 'Aunque es una fábula filosófica, contiene una profunda reflexión sobre el amor y las relaciones humanas.', image: 'https://images.unsplash.com/photo-1531346688376-ab6275c4725e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80'}
                ]
            },
            {
                key: 'misterio',
                name: 'Misterio',
                books: [
                    {id: 'misterio-1', title: 'El Silencio de los Corderos', author: 'Thomas Harris', price: 420, description: 'La agente del FBI Clarice Starling busca la ayuda del encarcelado Dr. Hannibal Lecter para atrapar a un asesino en serie.', image: 'https://resources.sanborns.com.mx/imagenes-sanborns-ii/1200/9786074153590.jpg'},
                    {id: 'misterio-2', title: 'Asesinato en el Orient Express', author: 'Agatha Christie', price: 350, description: 'El detective Hércules Poirot investiga un asesinato a bordo del lujoso tren Orient Express, con todos los pasajeros como sospechosos.', image: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?ixlib=rb-4.0.3&auto=format&fit=crop&w=1348&q=80'},
                    {id: 'misterio-3', title: 'El Código Da Vinci', author: 'Dan Brown', price: 390, description: 'El simbólogo Robert Langdon se ve involucrado en una conspiración que involucra a la Iglesia Católica y un secreto milenario.', image: 'https://images.unsplash.com/photo-1531901599639-a89bb60971a3?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80'},
                    {id: 'misterio-4', title: 'Sherlock Holmes: Estudio en Escarlata', author: 'Arthur Conan Doyle', price: 310, description: 'La primera aparición de Sherlock Holmes y el Dr. Watson, investigando un misterioso asesinato en Londres.', image: 'https://images.unsplash.com/photo-1589998059171-988d887df646?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80'},
                    {id: 'misterio-5', title: 'La Chica del Tren', author: 'Paula Hawkins', price: 370, description: 'Una mujer que viaja diariamente en tren se obsesiona con una pareja que ve desde la ventana, y se ve involucrada en una investigación de desaparición.', image: 'https://images.unsplash.com/photo-1514894780887-121968d00567?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80'},
                    {id: 'misterio-6', title: 'Diez Negritos', author: 'Agatha Christie', price: 340, description: 'Diez personas son invitadas a una isla remota donde comienzan a ser asesinadas una por una, según una canción infantil.', image: 'https://images.unsplash.com/photo-1531346688376-ab6275c4725e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80'},
                    {id: 'misterio-7', title: 'El Psicoanalista', author: 'John Katzenbach', price: 410, description: 'Un psicoanalista recibe una amenaza anónima: tiene 15 días para descubrir la identidad de quien lo amenaza o morirá.', image: 'https://images.unsplash.com/photo-1541963463532-d68292c34b19?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80'},
                    {id: 'misterio-8', title: 'La Sombra del Viento', author: 'Carlos Ruiz Zafón', price: 430, description: 'Un joven descubre un libro maldito en el Cementerio de los Libros Olvidados y se ve perseguido por un hombre que quiere destruirlo.', image: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?ixlib=rb-4.0.3&auto=format&fit=crop&w=1348&q=80'},
                    {id: 'misterio-9', title: 'Los Hombres que No Amaban a las Mujeres', author: 'Stieg Larsson', price: 450, description: 'El periodista Mikael Blomkvist y la hacker Lisbeth Salander investigan la desaparición de una mujer hace 40 años.', image: 'https://images.unsplash.com/photo-1531901599639-a89bb60971a3?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80'},
                    {id: 'misterio-10', title: 'El Secreto de sus Ojos', author: 'Eduardo Sacheri', price: 380, description: 'Un ex empleado judicial escribe una novela sobre un crimen que investigó hace 25 años, reabriendo heridas del pasado.', image: 'https://images.unsplash.com/photo-1589998059171-988d887df646?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80'},
                    {id: 'misterio-11', title: 'La Verdad sobre el Caso Harry Quebert', author: 'Joël Dicker', price: 420, description: 'Un joven escritor investiga un asesinato ocurrido 33 años atrás que involucra a su mentor, el famoso escritor Harry Quebert.', image: 'https://images.unsplash.com/photo-1514894780887-121968d00567?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80'},
                    {id: 'misterio-12', title: 'El Guardián entre el Centeno', author: 'J.D. Salinger', price: 320, description: 'Aunque no es un misterio tradicional, sigue las reflexiones de Holden Caulfield después de ser expulsado de su escuela.', image: 'https://images.unsplash.com/photo-1531346688376-ab6275c4725e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80'},
                    {id: 'misterio-13', title: 'El Halcón Maltés', author: 'Dashiell Hammett', price: 330, description: 'El detective Sam Spade investiga el robo de una valiosa estatuilla, el halcón maltés, en esta novela fundacional del noir.', image: 'https://images.unsplash.com/photo-1541963463532-d68292c34b19?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80'},
                    {id: 'misterio-14', title: 'El Club de la Buena Estrella', author: 'Amy Tan', price: 360, description: 'Aunque principalmente sobre relaciones familiares, contiene misterios del pasado que las protagonistas deben resolver.', image: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?ixlib=rb-4.0.3&auto=format&fit=crop&w=1348&q=80'},
                    {id: 'misterio-15', title: 'La Casa de los Espíritus', author: 'Isabel Allende', price: 400, description: 'Una saga familiar que contiene misterios y secretos que se desarrollan a lo largo de varias generaciones en Chile.', image: 'https://images.unsplash.com/photo-1531901599639-a89bb60971a3?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80'},
                    {id: 'misterio-16', title: 'El Resplandor', author: 'Stephen King', price: 410, description: 'Un hombre acepta el trabajo de cuidador de un hotel aislado durante el invierno, donde fuerzas sobrenaturales lo enloquecen.', image: 'https://images.unsplash.com/photo-1589998059171-988d887df646?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80'},
                    {id: 'misterio-17', title: 'La Isla del Tesoro', author: 'Robert Louis Stevenson', price: 290, description: 'El joven Jim Hawkins se embarca en la búsqueda de un tesoro pirata, enfrentándose a motines y traiciones.', image: 'https://images.unsplash.com/photo-1514894780887-121968d00567?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80'},
                    {id: 'misterio-18', title: 'El Fantasma de la Ópera', author: 'Gaston Leroux', price: 310, description: 'Un misterioso fantasma aterroriza la Ópera de París mientras se enamora de una joven cantante.', image: 'https://images.unsplash.com/photo-1531346688376-ab6275c4725e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80'},
                    {id: 'misterio-19', title: 'La Milla Verde', author: 'Stephen King', price: 430, description: 'En una prisión en los años 30, un guardia descubre que un preso condenado a muerte tiene poderes sobrenaturales.', image: 'https://images.unsplash.com/photo-1541963463532-d68292c34b19?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80'}
                ]
            },
            {
                key: 'biografia',
                name: 'Biografía',
                books: [
                    {id: 'biografia-1', title: 'Steve Jobs', author: 'Walter Isaacson', price: 480, description: 'La biografía autorizada del cofundador de Apple, basada en más de 40 entrevistas con Jobs y conversaciones con familiares y colegas.', image: 'https://images.unsplash.com/photo-1541963463532-d68292c34b19?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80'},
                    {id: 'biografia-2', title: 'Einstein: Su Vida y su Universo', author: 'Walter Isaacson', price: 520, description: 'Una exhaustiva biografía que explora la vida personal y las revolucionarias ideas científicas de Albert Einstein.', image: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?ixlib=rb-4.0.3&auto=format&fit=crop&w=1348&q=80'},
                    {id: 'biografia-3', title: 'Leonardo da Vinci', author: 'Walter Isaacson', price: 550, description: 'Basada en miles de páginas de los cuadernos de Leonardo y nuevos descubrimientos sobre su vida y obra.', image: 'https://images.unsplash.com/photo-1531901599639-a89bb60971a3?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80'},
                    {id: 'biografia-4', title: 'El Diario de Ana Frank', author: 'Ana Frank', price: 320, description: 'Los diarios personales escritos por Ana Frank mientras se escondía con su familia durante la ocupación nazi de los Países Bajos.', image: 'https://images.unsplash.com/photo-1589998059171-988d887df646?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80'},
                    {id: 'biografia-5', title: 'Mi Lucha', author: 'Nelson Mandela', price: 450, description: 'Las memorias del primer presidente negro de Sudáfrica, que pasó 27 años en prisión por su lucha contra el apartheid.', image: 'https://images.unsplash.com/photo-1514894780887-121968d00567?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80'},
                    {id: 'biografia-6', title: 'Churchill: Una Vida', author: 'Martin Gilbert', price: 580, description: 'La biografía definitiva de Winston Churchill, basada en investigaciones de archivos privados y documentos oficiales.', image: 'https://images.unsplash.com/photo-1531346688376-ab6275c4725e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80'},
                    {id: 'biografia-7', title: 'Frida: Una Biografía de Frida Kahlo', author: 'Hayden Herrera', price: 420, description: 'La biografía más completa de la pintora mexicana Frida Kahlo, explorando su arte, sus relaciones y su sufrimiento físico.', image: 'https://images.unsplash.com/photo-1541963463532-d68292c34b19?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80'},
                    {id: 'biografia-8', title: 'Cleopatra: Una Vida', author: 'Stacy Schiff', price: 460, description: 'Una reconstrucción meticulosa de la vida de Cleopatra, desmitificando leyendas y presentando a la verdadera mujer detrás del mito.', image: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?ixlib=rb-4.0.3&auto=format&fit=crop&w=1348&q=80'},
                    {id: 'biografia-9', title: 'Benjamin Franklin: Una Vida Americana', author: 'Walter Isaacson', price: 490, description: 'La biografía del polifacético Benjamin Franklin: inventor, escritor, diplomático y uno de los Padres Fundadores de Estados Unidos.', image: 'https://images.unsplash.com/photo-1531901599639-a89bb60971a3?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80'},
                    {id: 'biografia-10', title: 'Marie Curie: Una Vida', author: 'Françoise Giroud', price: 410, description: 'La vida de la primera mujer en ganar un Premio Nobel y la única persona en ganarlo en dos categorías científicas diferentes.', image: 'https://images.unsplash.com/photo-1589998059171-988d887df646?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80'},
                    {id: 'biografia-11', title: 'Alexander Hamilton', author: 'Ron Chernow', price: 530, description: 'La biografía que inspiró el musical de Broadway, sobre el primer Secretario del Tesoro de Estados Unidos.', image: 'https://images.unsplash.com/photo-1514894780887-121968d00567?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80'},
                    {id: 'biografia-12', title: 'La Reina Victoria', author: 'Julia Baird', price: 470, description: 'Una nueva visión de la reina Victoria, mostrándola como una mujer fuerte, apasionada y decidida que gobernó por 63 años.', image: 'https://images.unsplash.com/photo-1531346688376-ab6275c4725e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80'},
                    {id: 'biografia-13', title: 'Sapiens: De Animales a Dioses', author: 'Yuval Noah Harari', price: 440, description: 'Aunque es más una historia de la humanidad, contiene elementos biográficos de la especie humana como un todo.', image: 'https://images.unsplash.com/photo-1541963463532-d68292c34b19?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80'},
                    {id: 'biografia-14', title: 'Elon Musk: Tesla, SpaceX y la Búsqueda de un Futuro Fantástico', author: 'Ashlee Vance', price: 460, description: 'La biografía del emprendedor que está revolucionando la industria automotriz, la exploración espacial y la energía sostenible.', image: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?ixlib=rb-4.0.3&auto=format&fit=crop&w=1348&q=80'},
                    {id: 'biografia-15', title: 'Malcolm X: Una Vida de Reinvención', author: 'Manning Marable', price: 430, description: 'Una biografía revolucionaria que redefine nuestra comprensión del líder de los derechos civiles Malcolm X.', image: 'https://images.unsplash.com/photo-1531901599639-a89bb60971a3?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80'},
                    {id: 'biografia-16', title: 'Gandhi: Una Vida', author: 'Yogesh Chadha', price: 410, description: 'La biografía definitiva de Mahatma Gandhi, el hombre que lideró la India a la independencia mediante la resistencia no violenta.', image: 'https://images.unsplash.com/photo-1589998059171-988d887df646?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80'},
                    {id: 'biografia-17', title: 'La Princesa Diana: Una Biografía', author: 'Andrew Morton', price: 390, description: 'La biografía que reveló la infelicidad de Diana en su matrimonio con el Príncipe Carlos y cambió para siempre la monarquía británica.', image: 'https://images.unsplash.com/photo-1514894780887-121968d00567?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80'},
                    {id: 'biografia-18', title: 'Catherine the Great: Portrait of a Woman', author: 'Robert K. Massie', price: 510, description: 'La vida de Catalina la Grande, la emperatriz alemana que gobernó Rusia durante 34 años y la expandió considerablemente.', image: 'https://images.unsplash.com/photo-1531346688376-ab6275c4725e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80'},
                    {id: 'biografia-19', title: 'La Historia de los Beatles', author: 'Bob Spitz', price: 540, description: 'La biografía definitiva de la banda más influyente de la historia de la música popular, basada en años de investigación.', image: 'https://images.unsplash.com/photo-1541963463532-d68292c34b19?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80'}
                ]
            }
        ];
        
        const books = [];
        
        categories.forEach(categoryData => {
            categoryData.books.forEach(book => {
                books.push({
                    ...book,
                    category: categoryData.key,
                    featured: Math.random() > 0.7 // Algunos libros son destacados
                });
            });
        });
        
        return books;
    }
    
    function getFeaturedBooks(books) {
        return books.filter(book => book.featured).slice(0, 6); // Máximo 6 destacados
    }
    
    function getCategoryName(categoryKey) {
        const categoryNames = {
            'fantasia': 'Fantasía',
            'ciencia-ficcion': 'Ciencia Ficción',
            'romance': 'Romance',
            'misterio': 'Misterio',
            'biografia': 'Biografía',
            'all': 'Todos'
        };
        
        return categoryNames[categoryKey] || categoryKey;
    }
    
    // Renderizar libros según categoría
    function renderBooks() {
        // Filtrar libros por categoría
        let filteredBooks = booksData;
        if (appState.currentCategory !== 'all') {
            filteredBooks = booksData.filter(book => book.category === appState.currentCategory);
        }
        
        // Calcular índices para paginación
        const startIndex = (appState.currentPage - 1) * appState.booksPerPage;
        const endIndex = startIndex + appState.booksPerPage;
        const booksToDisplay = filteredBooks.slice(startIndex, endIndex);
        
        // Limpiar contenedor
        booksContainer.innerHTML = '';
        
        // Crear elementos de libro
        booksToDisplay.forEach(book => {
            const bookElement = createBookElement(book);
            booksContainer.appendChild(bookElement);
        });
        
        // Actualizar información de página
        updatePageInfo(filteredBooks.length);
    }
    
    // Crear elemento HTML para un libro
    function createBookElement(book) {
        const bookElement = document.createElement('div');
        bookElement.className = 'book-card';
        bookElement.dataset.id = book.id;
        bookElement.dataset.category = book.category;
        
        bookElement.innerHTML = `
            <div class="book-image">
                <img src="${book.image}" alt="${book.title}">
                <div class="book-category">${getCategoryName(book.category)}</div>
            </div>
            <div class="book-info">
                <h3 class="book-title">${book.title}</h3>
                <p class="book-author">${book.author}</p>
                <p class="book-description">${book.description}</p>
                <p class="book-price">${book.price}</p>
                <button class="add-to-cart" data-id="${book.id}">
                    <i class="fas fa-cart-plus"></i> Agregar al Carrito
                </button>
            </div>
        `;
        
        return bookElement;
    }
    
    // Renderizar libros destacados
    function renderFeaturedBooks() {
        featuredContainer.innerHTML = '';
        
        featuredBooks.forEach(book => {
            const bookElement = createFeaturedBookElement(book);
            featuredContainer.appendChild(bookElement);
        });
    }
    
    // Crear elemento HTML para libro destacado
    function createFeaturedBookElement(book) {
        const bookElement = document.createElement('div');
        bookElement.className = 'featured-book';
        
        bookElement.innerHTML = `
            <div class="book-image">
                <img src="${book.image}" alt="${book.title}">
                <div class="book-category">${getCategoryName(book.category)}</div>
                <div class="featured-badge">DESTACADO</div>
            </div>
            <div class="book-info">
                <h3 class="book-title">${book.title}</h3>
                <p class="book-author">${book.author}</p>
                <p class="book-description">${book.description}</p>
                <p class="book-price">${book.price}</p>
                <button class="add-to-cart" data-id="${book.id}">
                    <i class="fas fa-cart-plus"></i> Agregar al Carrito
                </button>
            </div>
        `;
        
        return bookElement;
    }
    
    // Actualizar información de página
    function updatePageInfo(totalBooks) {
        const totalPages = Math.ceil(totalBooks / appState.booksPerPage);
        const pageInfoElement = document.getElementById('page-info');
        pageInfoElement.textContent = `Página ${appState.currentPage} de ${totalPages}`;
        
        // Habilitar/deshabilitar botones de paginación
        const prevButton = document.getElementById('prev-page');
        const nextButton = document.getElementById('next-page');
        
        prevButton.disabled = appState.currentPage === 1;
        nextButton.disabled = appState.currentPage === totalPages;
    }
    
    // Configurar event listeners
    function setupEventListeners() {
        // Filtros de categoría
        document.querySelectorAll('.filter-btn').forEach(button => {
            button.addEventListener('click', function() {
                // Actualizar botón activo
                document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
                this.classList.add('active');
                
                // Actualizar categoría y renderizar
                appState.currentCategory = this.dataset.category;
                appState.currentPage = 1;
                renderBooks();
            });
        });
        
        // Paginación
        document.getElementById('prev-page').addEventListener('click', function() {
            if (appState.currentPage > 1) {
                appState.currentPage--;
                renderBooks();
            }
        });
        
        document.getElementById('next-page').addEventListener('click', function() {
            const totalBooks = appState.currentCategory === 'all' 
                ? booksData.length 
                : booksData.filter(book => book.category === appState.currentCategory).length;
            const totalPages = Math.ceil(totalBooks / appState.booksPerPage);
            
            if (appState.currentPage < totalPages) {
                appState.currentPage++;
                renderBooks();
            }
        });
        
        // Carrito - abrir/cerrar modal
        document.getElementById('cart-toggle').addEventListener('click', function() {
            cartModal.style.display = 'flex';
        });
        
        document.querySelector('.close-modal').addEventListener('click', function() {
            cartModal.style.display = 'none';
        });
        
        window.addEventListener('click', function(event) {
            if (event.target === cartModal) {
                cartModal.style.display = 'none';
            }
        });
        
        // Agregar al carrito (event delegation)
        document.addEventListener('click', function(event) {
            if (event.target.classList.contains('add-to-cart') || event.target.closest('.add-to-cart')) {
                const button = event.target.classList.contains('add-to-cart') ? 
                    event.target : event.target.closest('.add-to-cart');
                const bookId = button.dataset.id;
                addToCart(bookId);
            }
            
            // Eliminar del carrito
            if (event.target.classList.contains('remove-item') || event.target.closest('.remove-item')) {
                const button = event.target.classList.contains('remove-item') ? 
                    event.target : event.target.closest('.remove-item');
                const bookId = button.dataset.id;
                removeFromCart(bookId);
            }
            
            // Editar comentario
            if (event.target.classList.contains('edit-comment-btn') || event.target.closest('.edit-comment-btn')) {
                const button = event.target.classList.contains('edit-comment-btn') ? 
                    event.target : event.target.closest('.edit-comment-btn');
                const commentElement = button.closest('.comment');
                const commentId = parseInt(commentElement.dataset.id);
                editComment(commentId);
            }
            
            // Eliminar comentario
            if (event.target.classList.contains('delete-comment-btn') || event.target.closest('.delete-comment-btn')) {
                const button = event.target.classList.contains('delete-comment-btn') ? 
                    event.target : event.target.closest('.delete-comment-btn');
                const commentElement = button.closest('.comment');
                const commentId = parseInt(commentElement.dataset.id);
                deleteComment(commentId);
            }
        });
        
        // Botones de cantidad en el carrito
        document.addEventListener('click', function(event) {
            if (event.target.classList.contains('quantity-btn')) {
                const bookId = event.target.dataset.id;
                const action = event.target.dataset.action;
                updateCartQuantity(bookId, action);
            }
        });
        
        // Formulario de comentarios
        commentForm.addEventListener('submit', function(event) {
            event.preventDefault();
            
            const author = document.getElementById('comment-author').value;
            const content = document.getElementById('comment-content').value;
            
            if (author && content) {
                addNewComment(author, content);
                commentForm.reset();
            }
        });
        
        // Botón de pago
        document.getElementById('checkout-btn').addEventListener('click', function() {
            if (appState.cart.length === 0) {
                alert('Tu carrito está vacío. Agrega algunos libros antes de proceder al pago.');
                return;
            }
            
            const total = appState.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
            alert(`¡Gracias por tu compra! Total: $${total.toFixed(2)} MXN\n\nEsta es una demostración, por lo que no se procesará ningún pago real.`);
            
            // Vaciar carrito después de la compra
            appState.cart = [];
            updateCartDisplay();
            cartModal.style.display = 'none';
        });
    }
    
    // Funciones del carrito
    function addToCart(bookId) {
        // Encontrar el libro en los datos
        const book = booksData.find(b => b.id === bookId);
        
        if (!book) return;
        
        // Verificar si ya está en el carrito
        const existingItemIndex = appState.cart.findIndex(item => item.id === bookId);
        
        if (existingItemIndex >= 0) {
            // Incrementar cantidad si ya existe
            appState.cart[existingItemIndex].quantity += 1;
        } else {
            // Agregar nuevo item al carrito
            appState.cart.push({
                id: book.id,
                title: book.title,
                price: book.price,
                quantity: 1,
                image: book.image
            });
        }
        
        updateCartDisplay();
        
        // Mostrar confirmación
        showNotification(`"${book.title}" agregado al carrito`);
    }
    
    function removeFromCart(bookId) {
        appState.cart = appState.cart.filter(item => item.id !== bookId);
        updateCartDisplay();
    }
    
    function updateCartQuantity(bookId, action) {
        const itemIndex = appState.cart.findIndex(item => item.id === bookId);
        
        if (itemIndex >= 0) {
            if (action === 'increase') {
                appState.cart[itemIndex].quantity += 1;
            } else if (action === 'decrease') {
                appState.cart[itemIndex].quantity -= 1;
                
                // Si la cantidad llega a 0, eliminar del carrito
                if (appState.cart[itemIndex].quantity <= 0) {
                    appState.cart.splice(itemIndex, 1);
                }
            }
            
            updateCartDisplay();
        }
    }
    
    function updateCartDisplay() {
        // Actualizar contador
        const totalItems = appState.cart.reduce((sum, item) => sum + item.quantity, 0);
        cartCountElement.textContent = totalItems;
        
        // Actualizar contenido del carrito
        cartItemsContainer.innerHTML = '';
        
        if (appState.cart.length === 0) {
            cartItemsContainer.innerHTML = `
                <div class="empty-cart">
                    <i class="fas fa-shopping-basket"></i>
                    <p>Tu carrito está vacío</p>
                    <p>Agrega algunos libros para continuar</p>
                </div>
            `;
        } else {
            appState.cart.forEach(item => {
                const cartItemElement = document.createElement('div');
                cartItemElement.className = 'cart-item';
                
                cartItemElement.innerHTML = `
                    <div class="cart-item-image">
                        <img src="${item.image}" alt="${item.title}">
                    </div>
                    <div class="cart-item-details">
                        <h4 class="cart-item-title">${item.title}</h4>
                        <p class="cart-item-price">$${item.price} MXN</p>
                    </div>
                    <div class="cart-item-actions">
                        <button class="quantity-btn" data-id="${item.id}" data-action="decrease">-</button>
                        <span>${item.quantity}</span>
                        <button class="quantity-btn" data-id="${item.id}" data-action="increase">+</button>
                        <button class="remove-item" data-id="${item.id}"><i class="fas fa-trash"></i></button>
                    </div>
                `;
                
                cartItemsContainer.appendChild(cartItemElement);
            });
        }
        
        // Actualizar total
        const totalPrice = appState.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        cartTotalPriceElement.textContent = `$${totalPrice.toFixed(2)} MXN`;
    }
    
    // Funciones de comentarios
    function addNewComment(author, content) {
        // Crear nuevo comentario
        const newComment = {
            id: appState.comments.length + 1,
            author: author,
            date: getCurrentDate(),
            content: content
        };
        
        // Agregar a la lista
        appState.comments.unshift(newComment);
        
        // Renderizar comentarios
        renderComments();
        
        // Mostrar confirmación
        showNotification('Comentario agregado exitosamente');
    }
    
    function editComment(commentId) {
        // Encontrar el comentario
        const commentIndex = appState.comments.findIndex(c => c.id === commentId);
        
        if (commentIndex < 0) return;
        
        const comment = appState.comments[commentIndex];
        
        // Pedir nuevo contenido
        const newContent = prompt('Edita tu comentario:', comment.content);
        
        if (newContent && newContent.trim() !== '') {
            // Actualizar comentario
            appState.comments[commentIndex].content = newContent.trim();
            appState.comments[commentIndex].date = getCurrentDate() + ' (editado)';
            
            // Renderizar comentarios
            renderComments();
            
            showNotification('Comentario editado exitosamente');
        }
    }
    
    function deleteComment(commentId) {
        // Confirmar eliminación
        if (confirm('¿Estás seguro de que quieres eliminar este comentario?')) {
            // Eliminar comentario
            appState.comments = appState.comments.filter(c => c.id !== commentId);
            
            // Renderizar comentarios
            renderComments();
            
            showNotification('Comentario eliminado exitosamente');
        }
    }
    
    function renderComments() {
        existingCommentsContainer.innerHTML = '';
        
        appState.comments.forEach(comment => {
            const commentElement = document.createElement('div');
            commentElement.className = 'comment';
            commentElement.dataset.id = comment.id;
            
            commentElement.innerHTML = `
                <div class="comment-header">
                    <div class="comment-author">${comment.author}</div>
                    <div class="comment-date">${comment.date}</div>
                </div>
                <div class="comment-content">
                    <p>${comment.content}</p>
                </div>
                <div class="comment-actions">
                    <button class="edit-comment-btn"><i class="fas fa-edit"></i> Editar</button>
                    <button class="delete-comment-btn"><i class="fas fa-trash"></i> Eliminar</button>
                </div>
            `;
            
            existingCommentsContainer.appendChild(commentElement);
        });
    }
    
    // Funciones auxiliares
    function getCurrentDate() {
        const now = new Date();
        const options = { day: 'numeric', month: 'long', year: 'numeric' };
        return now.toLocaleDateString('es-ES', options);
    }
    
    function showNotification(message) {
        // Crear elemento de notificación
        const notification = document.createElement('div');
        notification.className = 'notification';
        notification.textContent = message;
        
        // Estilos para la notificación
        notification.style.position = 'fixed';
        notification.style.bottom = '25px';
        notification.style.right = '25px';
        notification.style.backgroundColor = 'var(--dark-color)';
        notification.style.color = 'var(--light-color)';
        notification.style.padding = '1rem 1.8rem';
        notification.style.borderRadius = 'var(--border-radius)';
        notification.style.boxShadow = '0 10px 25px rgba(0, 0, 0, 0.2)';
        notification.style.zIndex = '3000';
        notification.style.fontWeight = '600';
        notification.style.fontSize = '1rem';
        notification.style.borderLeft = '5px solid var(--highlight-color)';
        notification.style.maxWidth = '350px';
        notification.style.animation = 'slideIn 0.3s ease-out';
        
        // Animación CSS
        const style = document.createElement('style');
        style.textContent = `
            @keyframes slideIn {
                from {
                    transform: translateX(100%);
                    opacity: 0;
                }
                to {
                    transform: translateX(0);
                    opacity: 1;
                }
            }
            
            @keyframes fadeOut {
                from {
                    opacity: 1;
                }
                to {
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
        
        // Agregar al documento
        document.body.appendChild(notification);
        
        // Eliminar después de 3 segundos
        setTimeout(() => {
            notification.style.animation = 'fadeOut 0.5s ease-out';
            
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.parentNode.removeChild(notification);
                }
                if (style.parentNode) {
                    style.parentNode.removeChild(style);
                }
            }, 500);
        }, 3000);
    }
});