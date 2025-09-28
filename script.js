document.addEventListener('DOMContentLoaded', () => {
    const characterNameEl = document.getElementById('character-name');
    const dialogueTextEl = document.getElementById('dialogue-text');
    const sceneImageEl = document.getElementById('scene-image');
    const choicesContainerEl = document.getElementById('choices-container');
    const bodyEl = document.body;

    const characterHokasha = "حوكشة";
    const characterFulla = "فُلّة";

    const scenes = [
        {
            scene: 1,
            backgroundClass: 'scene-1-bg',
            image: 'images/scene1.png',
            character: characterHokasha,
            dialogue: "أنا بجد ندمان يا فُلّة. ندمان على كل مرة اختفيت فيها فجأة. دي كانت غباوة مني. لازم أروح لـ فُلّة وأصلح اللي حصل. مفيش وقت للهروب تاني.",
            choices: [
                { text: "التالي", nextScene: 2 }
            ]
        },
        {
            scene: 2,
            backgroundClass: 'scene-2-bg',
            image: 'images/scene2.png',
            character: characterHokasha,
            dialogue: "أنا كان لازم أكون جنبك دايماً، وده وعد مني بالتغيير.",
            choices: [
                { text: "أنا آسف بس كنت مضغوط في الشغل.", isWrong: true, correctText: "أنا كان لازم أكون جنبك دايماً، وده وعد مني بالتغيير." },
                { text: "أنا كان لازم أكون جنبك دايماً، وده وعد مني بالتغيير.", nextScene: 3 }
            ],
            postChoiceDialogue: "بجد يا فُلّة، أنا كنت بتعذب عشان ما كنتش جنبك، بس ده مش مبرر. الأهم دلوقتي هو الوعد."
        },
        {
            scene: 3,
            backgroundClass: 'scene-3-bg',
            image: 'images/scene3.png',
            character: characterHokasha,
            dialogue: "بصي كده يا فُلّة على العصفورة دي...",
            choices: [
                { text: "لمس الورد", nextScene: 4 }
            ]
        },
        {
            scene: 4,
            backgroundClass: 'scene-4-bg',
            image: 'images/scene4.png',
            character: characterHokasha,
            dialogue: `يا فُلّة، فاكرة الأيام اللي كنا بننزل فيها نتمشى؟ كانت أيام حلوة... وعد مني إن صداقتنا دلوقتي هتبقى أحسن وأقوى.`,
            choices: [
                { text: `أنا أقبل اعتذار ${characterHokasha} ونبدأ من جديد.`, nextScene: null } // End of story
            ]
        }
    ];

    let currentSceneIndex = 0;

    function renderScene(sceneIndex) {
        const scene = scenes[sceneIndex];
        currentSceneIndex = sceneIndex;

        // Update background
        bodyEl.className = scene.backgroundClass;

        // Update image
        sceneImageEl.style.opacity = 0;
        setTimeout(() => {
            sceneImageEl.src = scene.image;
            sceneImageEl.alt = `مشهد ${scene.scene}`;
            sceneImageEl.style.opacity = 1;
        }, 500);


        // Update dialogue
        characterNameEl.textContent = scene.character;
        dialogueTextEl.textContent = scene.dialogue;

        // Clear and render choices
        choicesContainerEl.innerHTML = '';
        scene.choices.forEach(choice => {
            const button = document.createElement('button');
            button.textContent = choice.text;

            if (choice.isWrong) {
                button.classList.add('wrong-choice');
                button.addEventListener('mouseover', () => {
                    button.textContent = choice.correctText;
                    button.classList.remove('wrong-choice');
                });
                 button.addEventListener('click', () => {
                    // This button now acts like the correct one after text change
                    handleChoice(scenes[1].choices[1]);
                });
            } else {
                button.addEventListener('click', () => handleChoice(choice));
            }

            choicesContainerEl.appendChild(button);
        });
    }

    function handleChoice(choice) {
        const currentScene = scenes[currentSceneIndex];

        if (currentScene.postChoiceDialogue) {
            dialogueTextEl.textContent = currentScene.postChoiceDialogue;
            choicesContainerEl.innerHTML = ''; // Clear choices
            setTimeout(() => {
                 if (choice.nextScene !== null) {
                    renderScene(choice.nextScene - 1);
                }
            }, 3000); // Wait 3 seconds before moving to the next scene
        } else {
             if (choice.nextScene !== null) {
                renderScene(choice.nextScene - 1);
            } else {
                // Handle end of the story
                characterNameEl.textContent = "النهاية";
                dialogueTextEl.textContent = "أتمنى تكون رسالتي وصلتك.";
                choicesContainerEl.innerHTML = '';
            }
        }
    }

    // Start the game
    renderScene(0);
});