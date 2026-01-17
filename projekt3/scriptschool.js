let dictionary2 = JSON.parse(localStorage.getItem('dictionary2')) || {
"head west": "Richtung Westen gehen",
"boot": "Kofferraum",
"appear": "auftauchen",
"überholen": "overtake",
"überholen": "overtook",
"überholen": "overtaken",

"you got it": "Du hast es",
"nail": "Nagel",
"whose": "wessen",
"his": "seine",
"be up for sth": "bei etwas dabei sein, mitmachen",
"engine": "Motor",
"risk": "riskieren",


//seite 214 215
"bully" : "tyrannisieren",
"horrible" : "scheußlich",

"deal with" : "umgehen mit",
"peer pressure" : "Gruppendruck",
"peer" : "Gleichaltrige/r",
"interest" : "Interesse",
"classmate" : "Mitschüler/in",
"influence" : "beeinflussen",

"fit in" : "hineinpassen",
"such a" : "so ein/e",
"issue" : "Problem",
"cigarette" : "Zigarette",
"shoplifting" : "Ladendiebstahl",
"comfortable" : "sich wohlfühlen",
"agree on" : "sich einig sein über",

"support" : "unterstützen",
"steal" : "stehlen",
"accept" : "akzeptieren",
"lately" : "in letzter Zeit",
"the two of us" : "wir beide",

"badge" : "Anstecknadel",
"frustrating" : "frustrierend",
"discrimination" : "Diskriminierung",
"racism" : "Rassismus",
"it stops with me" : "bei mir hört es auf",
"racist" : "rassistisch",
"race" : "Volk",
"call names" : "beschimpfen",

"staff" : "Personal",
"question" : "befragen",
"society" : "Gesellschaft",
"prejudice" : "Vorurteil",
"campaign" : "Kampagne",
"matter" : "wichtig sein",
"face" : "sich einer Sache stellen",
//sätze zum lernen joaaa ✌✌
"He bullies other kids at school." : "Er tyrannisiert andere Kinder in der Schule.",
"The weather was horrible today." : "Das Wetter war heute scheußlich.",
"Ich kann mit dem Problem umgehen" : "I can deal with the problem.",
"Peer pressure can be strong." : "Gruppendruck kann stark sein.",
"He talked to one of his peers." : "Er hat mit einem seiner Gleichaltrigen gesprochen.",
"I have a big interest in music." : "Ich habe ein großes Interesse an Musik.",
"My classmate helped me today." : "Mein Mitschüler hat mir heute geholfen.",
"Music can influence your mood." : "Musik kann deine Stimmung beeinflussen.",

"She wants to fit in at school." : "Sie möchte in der Schule dazugehören.",
"This is a big issue for us." : "Das ist ein großes Problem für uns.",
"He found a cigarette outside." : "Er hat draußen eine Zigarette gefunden.",
"I feel comfortable here." : "Ich fühle mich hier wohl.",
"We agree on this point." : "Wir sind uns in diesem Punkt einig.",

"My parents support me a lot." : "Meine Eltern unterstützen mich sehr.",
"Someone tried to steal my bike." : "Jemand hat versucht, mein Fahrrad zu stehlen.",
"I accept your answer." : "Ich akzeptiere deine Antwort.",
"I’ve been tired lately." : "Ich war in letzter Zeit müde.",
"The two of us walked home." : "Wir beide sind nach Hause gelaufen.",

"He wore a badge on his jacket." : "Er trug eine Anstecknadel an seiner Jacke.",
"This game is frustrating." : "Dieses Spiel ist frustrierend.",
"Discrimination hurts people." : "Diskriminierung verletzt Menschen.",
"Racism is a big problem." : "Rassismus ist ein großes Problem.",
"It stops with me." : "Bei mir hört es auf.",
"Don't be racist." : "Sei nicht rassistisch.",
"They talked about race in class." : "Sie sprachen im Unterricht über Herkunft.",
"Don't call me names." : "Beschimpf mich nicht.",

"The staff was very friendly." : "Das Personal war sehr freundlich.",
"The teacher questioned him." : "Der Lehrer hat ihn befragt.",
"We live in a modern society." : "Wir leben in einer modernen Gesellschaft.",
"Prejudice makes life harder." : "Vorurteile machen das Leben schwer.",
"They started a new campaign." : "Sie haben eine neue Kampagne gestartet.",
"Your ideas matter to me." : "Deine Ideen sind mir wichtig.",
"I have to face the truth." : "Ich muss der Wahrheit ins Auge sehen.",


};
let randomGermanWord2;

function render2(){
    VocablaryList2.innerHTML = '';
    for(let key in dictionary2){
    VocablaryList2.innerHTML += `<li>${key} - ${dictionary2[key]} </li>`
     }

}

function nextVocabulary2(){
    let obj_keys = Object.keys(dictionary2);
       randomGermanWord2 = obj_keys[Math.floor(Math.random() * obj_keys.length)];
    word2.innerHTML = `${dictionary2[randomGermanWord2]} ?`;
}





function compare2(){
    if(germanText2.value == randomGermanWord2) {
        text2.innerHTML = 'RICHTIG!!!'
    } else { 
           text2.innerHTML = 'Falsch!!!'
        }
        germanText2.value = '';
        nextVocabulary2();
}