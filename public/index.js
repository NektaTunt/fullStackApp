async function getSightings() {
    try {
        const response = await fetch('/api')

        if (!response.ok) {
            throw new Error('Failed to fetch sightings')
        }

        const data = await response.json()

        renderCards(data)

    } catch (err) {
        console.log(err)
    }
}

function renderCards(data) {

    const container = document.getElementById('sightings-container')

    container.innerHTML = ''

    data.forEach(sighting => {

        const card = document.createElement('article')
        card.classList.add('sighting-card')

        card.innerHTML = `
            <small class="sighting-info"></small>
            <h2 class="sighting-title"></h2>
            <div class="sighting-text"></div>
            <button class="read-more">Read more</button>
        `

        const info = card.querySelector('.sighting-info')
        const title = card.querySelector('.sighting-title')
        const text = card.querySelector('.sighting-text')
        const button = card.querySelector('.read-more')

        const date = new Date(sighting.timestamp).toLocaleString('en-GB')

        info.textContent = `${date}, ${sighting.location}`
        title.textContent = sighting.title
        text.textContent = sighting.text

        button.addEventListener('click', () => {

            text.classList.toggle('expanded')

            button.textContent = text.classList.contains('expanded')
                ? 'Read less'
                : 'Read more'
        })

        container.appendChild(card)
    })
}

getSightings()