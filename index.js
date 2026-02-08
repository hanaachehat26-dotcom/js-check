// ===== FONCTIONS DE MANIPULATION DE CHAÎNES =====

// 1. Inverser une chaîne
function inverserChaine(str) {
    return str.split('').reverse().join('');
}

// 2. Compter les caractères
function compterCaracteres(str) {
    return str.length;
}

// 3. Mettre en majuscule la première lettre de chaque mot
function majusculeMots(phrase) {
    return phrase.split(' ').map(mot => 
        mot.charAt(0).toUpperCase() + mot.slice(1)
    ).join(' ');
}


// ===== FONCTIONS DU TABLEAU =====

// 4. Trouver le maximum
function trouverMax(tableau) {
    return Math.max(...tableau);
}

// 5. Trouver le minimum
function trouverMin(tableau) {
    return Math.min(...tableau);
}

// 6. Somme du tableau
function sommeTableau(tableau) {
    return tableau.reduce((acc, val) => acc + val, 0);
}

// 7. Filtrer le tableau (ex: garder nombres > 10)
function filtrerTableau(tableau, condition) {
    return tableau.filter(condition);
}


// ===== FONCTIONS MATHÉMATIQUES =====

// 8. Factorielle
function factorielle(n) {
    if (n === 0 || n === 1) return 1;
    return n * factorielle(n - 1);
}

// 9. Vérification nombre premier
function estPremier(n) {
    if (n < 2) return false;
    for (let i = 2; i <= Math.sqrt(n); i++) {
        if (n % i === 0) return false;
    }
    return true;
}

// 10. Suite de Fibonacci
function fibonacci(n) {
    const suite = [0, 1];
    for (let i = 2; i < n; i++) {
        suite.push(suite[i-1] + suite[i-2]);
    }
    return suite.slice(0, n);
}


// ===== EXEMPLES D'UTILISATION =====
console.log(inverserChaine("bonjour")); // "ruojnob"
console.log(compterCaracteres("hello")); // 5
console.log(majusculeMots("bonjour tout le monde")); // "Bonjour Tout Le Monde"

console.log(trouverMax([1, 5, 3, 9, 2])); // 9
console.log(trouverMin([1, 5, 3, 9, 2])); // 1
console.log(sommeTableau([1, 2, 3, 4])); // 10
console.log(filtrerTableau([5, 12, 8, 20], x => x > 10)); // [12, 20]

console.log(factorielle(5)); // 120
console.log(estPremier(7)); // true
console.log(estPremier(10)); // false
console.log(fibonacci(8)); // [0, 1, 1, 2, 3, 5, 8, 13]