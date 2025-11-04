// Configuración de Mautic
const MAUTIC_ENDPOINT = 'https://www.megadisk.net/registration/signup.php';

// 1. Validación de correo + console.log
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const isValid = re.test(String(email).toLowerCase());
    console.log(`[validateEmail] Email: "${email}" es válido?`, isValid);
    return isValid;
}

// 2. Funciones de popup (opcional: puedes dejarlas como están)
function showPopup() {
    const popup = document.getElementById('subscription-popup');
    if (popup) {
        popup.classList.add('show');
        popup.removeAttribute('hidden');
        popup.setAttribute('aria-hidden', 'false');
    }
}
function closePopup() {
    const popup = document.getElementById('subscription-popup');
    if (popup) {
        popup.classList.remove('show');
        popup.setAttribute('aria-hidden', 'true');
        popup.setAttribute('hidden', '');
    }
}

// Función para mostrar popup de error
function showErrorPopup() {
    const popup = document.getElementById('subscription-popup');
    if (popup) {
        popup.querySelector('h3').textContent = 'Subscription Error';
        popup.querySelector('p').textContent = 'There was an error processing your subscription. Please try again later.';
        showPopup();
    }
}

// 3. Función para enviar datos al servidor (proxy PHP)
async function submitToMautic(email) {
    try {

	const response = await fetch(`${MAUTIC_ENDPOINT}?e=${email}`);

        if (!response.ok) {
            console.error('[submitToMautic] HTTP error:', response.status);
            return false;
        }

	const text = await response.text();
        console.log('[submitToMautic] Response:', text);

        return true;

    } catch (error) {
        console.error('[submitToMautic] Fetch error:', error);
        return false;
    }
}

// 4. Función para manejar el envío del formulario
async function handleFormSubmit(form) {
    const emailInput = form.querySelector('input[type="email"]');
    const submitBtn = form.querySelector('button[type="submit"]');
    
    if (!emailInput || !submitBtn) return;

    const email = emailInput.value.trim();
    const originalBtnText = submitBtn.textContent;

    // Validación
    if (!validateEmail(email)) {
        alert('Please enter a valid email address.');
        return;
    }

    // Deshabilitar botón durante el envío
    submitBtn.textContent = 'Sending...';
    submitBtn.disabled = true;

    try {
        console.log('[formulario] 🔁 Enviando datos al servidor...');
        const success = await submitToMautic(email);

        if (success) {
            console.log('[formulario] ✅ Éxito al enviar a Mautic');
            showPopup();
            emailInput.value = '';
        } else {
            console.warn('[formulario] ❌ Falló el envío');
            showErrorPopup();
        }
    } catch (error) {
        console.error('[formulario] ❌ Error al enviar:', error);
        showErrorPopup();
    } finally {
        submitBtn.textContent = originalBtnText;
        submitBtn.disabled = false;
    }
}

// 5. Actualiza el event listener para el formulario
//document.addEventListener('DOMContentLoaded', function() {
    const newsletterForm = document.querySelector('.newsletter-form');
    if (newsletterForm) {
        newsletterForm.removeEventListener('submit', handleFormSubmit);
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            handleFormSubmit(this);
        });
    }
//});


    // Script Dinámico del Blog
//document.addEventListener('DOMContentLoaded', () => {
        const API_URL = 'https://www.offidocs.com/blog/wp-json/wp/v2/posts?_embed&per_page=1 ';
        const blogCard = document.querySelector('#blogoffidocs .alert-content-main1:last-child');

if (blogCard) {
        const noticeThumbnail = blogCard.querySelector('.notice-thumbnail-main1');
        const imageLink = blogCard.querySelector('.offidocs-link-main1');
        const postHeadline = blogCard.querySelector('.post-headline-main1');
        const postDateBadge = blogCard.querySelector('.post-date-badge-main1');
        const DEFAULT_IMAGE = "https://www.offidocs.com/blog/wp-content/uploads/2025/05/RunApps-1.png ";

        async function loadLatestPost() {
            try {
                const response = await fetch(API_URL);
                if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
                const [post] = await response.json();

                let imageUrl = DEFAULT_IMAGE;
                let imageFound = false;

                if (post._embedded?.['wp:featuredmedia']?.[0]?.source_url) {
                    imageUrl = post._embedded['wp:featuredmedia'][0].source_url;
                    imageFound = true;
                } else if (post.yoast_head_json?.['og:image']) {
                    imageUrl = post.yoast_head_json['og:image'].replace('http://', 'https://');
                    imageFound = true;
                } else if (post.featured_media) {
                    const mediaURL = `https://www.offidocs.com/blog/wp-json/wp/v2/media/${post.featured_media}`;
                    try {
                        const mediaResponse = await fetch(mediaURL);
                        if (mediaResponse.ok) {
                            const mediaData = await mediaResponse.json();
                            if (mediaData.source_url) {
                                imageUrl = mediaData.source_url;
                                imageFound = true;
                            }
                        }
                    } catch (err) {
                        console.warn("⚠️ Error fetching media:", err);
                    }
                }

                noticeThumbnail.src = `${imageUrl}?v=${Date.now()}`;
                noticeThumbnail.alt = post.title?.rendered || 'Imagen del artículo más reciente';

                if (post.link) {
                    imageLink.href = post.link;
                    postHeadline.textContent = post.title?.rendered || "Latest Blog Post";
                }

                if (post.date) {
                    const postDate = new Date(post.date);
                    postDateBadge.textContent = postDate.toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'short',
                        day: 'numeric'
                    });
                    postDateBadge.setAttribute('datetime', post.date);
                }
            } catch (error) {
                console.error("🚫 Error loading post:", error);
                noticeThumbnail.src = DEFAULT_IMAGE;
                noticeThumbnail.alt = "Imagen no disponible";
                postHeadline.textContent = "Latest Blog Post";
                postDateBadge.textContent = "Recently";
            }
        }

        loadLatestPost();
}
//    });


