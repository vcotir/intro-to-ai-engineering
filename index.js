/*
    Event handler on request from front-end
    Responses API request
    
*/
import openai from 'openai'
const client = new openai({
    apiKey: process.env.AI_KEY, 
    baseUrl: process.env.AI_URL,
    dangerouslyAllowBrowser: true
});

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
    
    // Make request to OpenAI response API
    try {
        const response = await client.responses.create({
            model: process.env.AI_MODEL,
            instructions: `You are a translator. From any language you support to: ${payload.targetLanguage}`,
            input: `${payload.startingText}`
        })
        console.log(response.output_text)
    
            //  Send text to translate, grab language translating to - send both to AI
            // Create system prompt
                // New prompt
        // Output on return field
        // After get output - display on output well
            // Change button to "Do Again :)"
            
        $translatedText.innerText = response.output_text
        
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