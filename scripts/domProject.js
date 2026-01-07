function handleCostKeyDown(event) {
            if (event.key === 'Enter') {
                calculateTotal()
            }
        }

        function calculateTotal() {
            const inputElement = document.querySelector('.js-cost-input')
            let cost = Number(inputElement.value);
            if (cost < 40) {
                cost = cost + 10;
            } else {
                cost
            }

            document.querySelector('.js-total-cost').innerHTML = `$${cost}`;        
        }

        function subscribe() {
            const btnElement = document.querySelector('.js-subscribe-btn')
            if (btnElement.innerText === 'Subscribe') {
                btnElement.innerHTML = 'Subscribed'
                btnElement.classList.add('is-subscribed')
            } else {
                btnElement.innerHTML = 'Subscribe'
                btnElement.classList.remove('is-subscribed')
            }
        }