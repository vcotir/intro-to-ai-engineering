const form = document.getElementById('lang-select')

const $initialTranslate = document.getElementById('initial-translate')
const $translatedText = document.getElementById('translated-text')
const $translationSection = document.getElementsByClassName("translation-field")[0]
const $translateAgain = document.getElementById("translate-again")
const $loading = document.getElementById('loading-section')

console.log('$translationSection', $translationSection)

const hideTranslate = () => {
    document.getElementById('translate-btn').classList.add('d-none')
}

const showTranslate = () => {
    document.getElementById('translate-btn').classList.remove('d-none')
}

const preRequest = () => {
    hideTranslate()
    $initialTranslate.classList.add('d-none')
    $loading.classList.remove('d-none')
}

const postRequest = () => {
    console.log('post request')
    $translateAgain.classList.remove('d-none')
    $translationSection.classList.remove('d-none')
    $loading.classList.add('d-none')
}

/* Error toast */
const errorToastEl = document.getElementById('error-toast')
const errorToast = bootstrap.Toast.getOrCreateInstance(errorToastEl)

form.addEventListener("submit", async (e) => {
    e.preventDefault()
    console.log('form submitted')
    preRequest()
    
    // PENDING PHASE
    const formData = new FormData(form)

    const payload = Object.fromEntries(formData);
    
    console.log('form value', form)
    console.log('payload', payload)
    console.log('targetLanguage', payload.targetLanguage)
    
    // Make request to the Express backend, which calls OpenAI.
    try {
        const response = await fetch('/response', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(payload)
        })

        const data = await response.json()

        if (!response.ok) {
            throw new Error(data.error || 'Translation failed')
        }
        
        $translatedText.innerText = data.translation
        
    } catch (err) {
        console.error('An unhandled error has occured!', err)
        errorToastEl.querySelector('.toast-body').textContent = `Error: ${err}`
        errorToast.show()
    }  
    postRequest()
})

$translateAgain.addEventListener('click', () => {
     showTranslate()
     $translateAgain.classList.add('d-none')
     $translationSection.classList.add('d-none')
     $initialTranslate.classList.remove('d-none')
})
    
console.log('hello world')
