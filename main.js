const startGame = async _ => {
	const res = await fetch('words.json');
	const words = await res.json();
	
	// Get random word
	const allKeys = Object.keys(words);

	// Random number depend on keys length
	const categoryIndex = Math.floor(Math.random() * allKeys.length);

	const category = allKeys[categoryIndex];

	document.querySelector('.game-info .category span').textContent = category;

	const categoryWords = words[category];

	const wordIndex = Math.floor(Math.random() * categoryWords.length);

	const theWord = categoryWords[wordIndex];

	// Get letters guess element
	const letterGuessContainer = document.querySelector('.letters-guess');

	// Conver the word to an Array
	const lettersAndSpace = [...theWord.toLowerCase()];

	// Create spans depend on Letters
	lettersAndSpace.forEach(letter => {
		// Create empty span
		const span = document.createElement('span');
		
		// If letter is a space
		if (letter === ' ') 
			// Add class to the span
			span.className = 'is-space';
			
		// Append the span to the letters guess container
		letterGuessContainer.appendChild(span);
	});

	// Letters
	const lettersArray = [..."abcdefghijklmnopqrstuvwxyz"];

	// Get letters container
	const lettersContainer = document.querySelector('.letters');

	const letterGuessSpans = letterGuessContainer.querySelectorAll('.letters-guess span');

	// Set wrong attempts
	let wrongAttempts = 0;

	// Select the draw elements
	const theDraw = document.querySelector('.hangman-draw');

	// End game function
	const endGame = _ => {
		// Create the popup div
		const div = document.createElement('div');
		
		// Create the text
		const divText = document.createTextNode(`Game over, The word was ${theWord}`);
		
		// Append the text to the div
		div.appendChild(divText);
		
		// Add class on the div
		div.className = 'lose-pop-up';
		
		// Append the popup div to the body
		document.body.appendChild(div);
	};
	
	const userWon = _ => {
		// Create the popup div
		const div = document.createElement('div');
		
		// Create the text
		const divText = document.createTextNode(`You won, number of wrong attempts ${wrongAttempts}`);
		
		// Append the text to the div
		div.appendChild(divText);
		
		// Add class on the div
		div.className = 'win-pop-up';
		
		// Append the popup div to the body
		document.body.appendChild(div);
	}

	// Generate letters
	lettersArray.forEach(letter => {
		// Create span
		const span = document.createElement('span');
		
		// Handle clicking on Letters
		span.addEventListener('click', _ => {
			span.classList.add('clicked');
			
			// Set the chose status
			let theStatus = false;
			
			// Get the letter
			const theClickedLetter = span.textContent.toLowerCase();
			
			lettersAndSpace.forEach((wordLetter, index) => {
				// If the clicked letter is equal to one of the chosen word letter
				if (theClickedLetter === wordLetter) {
					// Set status to correct
					theStatus = true;
					letterGuessSpans[index].textContent = theClickedLetter;
				}
			});
			
			// If letter is wrong
			if (!theStatus) {
				// Increase the wrong attempts
				wrongAttempts++;
				
				// Add wrong class on the draw element
				theDraw.classList.add(`wrong-${wrongAttempts}`);
				
				// Play fail sound
				document.querySelector('#fail').play();
				
				if (wrongAttempts === 8) {
					endGame();
					
					lettersContainer.classList.add('finished');
				}
			} else 
				// Play success sound
				document.querySelector('#success').play();
			if ([...letterGuessSpans].every(span => span.textContent) && wrongAttempts < 8) userWon();
		});
		
		// Create letter text node
		const theLetter = document.createTextNode(letter);
		
		// Append the letter to the span
		span.appendChild(theLetter);
		
		// Add class on the span
		span.className = 'letter-box';
		
		// Append span to the letters container
		lettersContainer.appendChild(span);
	});
}

startGame();