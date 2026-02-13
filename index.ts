import * as readline from 'readline';
import { CAGED_POSITION, TONES } from './constants';
import { getCagedArpeggio } from './arpeggio';

// Inclusive arnge
function randomNumber(min: number, max: number) {
    return Math.floor(Math.random() * (max - min + 1) + min)
}

function randomCagedArpeggio() {
    const toneIndex = randomNumber(0, TONES.length - 1)
    const posnIndex = randomNumber(0, CAGED_POSITION.length - 1)

    return { tone: TONES[toneIndex], cagedPosition: CAGED_POSITION[posnIndex] }
}

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

let currentArpeggio: { tone: string; cagedPosition: string; shape: string[][]; position: number } | null = null;

function displayQuestion() {
    const { tone, cagedPosition } = randomCagedArpeggio();
    const { shape, position } = getCagedArpeggio(tone, cagedPosition);
    
    // Store the arpeggio data for later display
    currentArpeggio = { tone, cagedPosition, shape, position };
    
    console.log('\n🎸 CAGED Arpeggio Practice 🎸');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log(`   Tone:     ${tone}`);
    console.log(`   Caged Position: ${cagedPosition}`);
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log('\nPress Enter for the answer, or type "q" to quit\n');
}

function displayAnswer() {
    if (!currentArpeggio) return;
    
    const { shape, position } = currentArpeggio;
    
    // Build a readable display for the shape
    // Strings are numbered 6 (low E) to 1 (high E)
    const stringLabels = ["6 (E)", "5 (A)", "4 (D)", "3 (G)", "2 (B)", "1 (E)"];
    const maxLabelLength = Math.max(...stringLabels.map(l => l.length));
    const shapeLines = shape.map((fretArr, i) => {
        const label = stringLabels[i].padEnd(maxLabelLength);
        return `${label}: ` + fretArr.join('  ');
    });
    
    console.log(`🎸 Arpeggio 🎸`);
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log(`   Position: ${position}`   )
    console.log('   Shape:\n');
    shapeLines.reverse().forEach(line => console.log(line));
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log('\nPress Enter for a new arpeggio, or type "q" to quit\n');
}

let showingAnswer = false;

function prompt() {
    rl.question('', (answer) => {
        const input = answer.trim().toLowerCase();
        
        if (input === 'q' || input === 'quit' || input === 'exit') {
            console.log('\n👋 Happy practicing!\n');
            rl.close();
            process.exit(0);
        } else {
            if (showingAnswer) {
                // User pressed enter after seeing the answer, show a new question
                showingAnswer = false;
                displayQuestion();
            } else {
                // User pressed enter after seeing the question, show the answer
                showingAnswer = true;
                displayAnswer();
            }
            prompt();
        }
    });
}

// Start the program
displayQuestion();
prompt();

