function compterNbVoyelles(mot) {
        let nbVoyelles = 0;
        let voyelles = ['a', 'e', 'i', 'o', 'u', 'y'];
        for (let lettre of mot) {
            if (voyelles.includes(lettre.toLowerCase())) {
                nbVoyelles ++;
            }
        }
        return nbVoyelles;
    }