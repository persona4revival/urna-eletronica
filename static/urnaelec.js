const caminhoSons = "urna%20eletronics/";

function votar() {

    let numero = document.getElementById("numero").value;
    let resultado = document.getElementById("resultado");
    let foto = document.getElementById("foto");
    let retrato = document.getElementById("retrato");

    foto.removeAttribute("src");

    let som = new Audio(`${caminhoSons}urna.mp3`);
    let som2 = new Audio(`${caminhoSons}che.mp3`)
    let som3 = new Audio(`${caminhoSons}brainrot.mp3`)
    let som4 = new Audio(`${caminhoSons}china.mp3`)
    let som5 = new Audio(`${caminhoSons}p5.mp3`)
    let som6 = new Audio(`${caminhoSons}aria.mp3`)
    let som7 = new Audio(`${caminhoSons}jack.mp3`)
    let som8 = new Audio(`${caminhoSons}nekopara.mp3`)
    let som9 = new Audio(`${caminhoSons}aprendi.mp3`)





// lista de candidatos padrão Amanda
    if (numero == "0013") {
        resultado.innerHTML = "Voto registrado: Lula";
        foto.src = "https://media1.tenor.com/m/0a09KUNuY6oAAAAC/lula-lula-presidente.gif";
        som.play();

    } else if (numero == "0022") {
        resultado.innerHTML = "Voto registrado: Flávio Bolsonaro";
        foto.src = "https://media1.tenor.com/m/4JL9AdylF8sAAAAC/bolsonaro-mito.gif";
        som.play();

    } else if (numero == "0077") {
        resultado.innerHTML = "Voto registrado: Professor Felipe";
        foto.src = "";
        som6.play();

    } else if (numero == "0018") {
        resultado.innerHTML = "Voto registrado: Muryllo";
        foto.src = "";
        som.play();

    } else if (numero == "0090") {
        resultado.innerHTML = "Voto registrado: Professor Juliano";
        foto.src = "";
        som.play();

    } else if (numero == "0111") {
        resultado.innerHTML = "Voto registrado: Ernesto Che Guevara";
        foto.src = "https://media1.tenor.com/m/nSs8YJu-krUAAAAC/ernesto-che-guevara.gif";
        som2.play();

    } else if (numero == "0067") {
        resultado.innerHTML = "Voto registrado: Tung Tung Tung Tung Sahur";
        foto.src = "https://media1.tenor.com/m/FGdPHK4LikEAAAAd/tung-tung-tung-sahur-tung-tung-god.gif";
        som3.play();

    } else if (numero == "0042") {
        resultado.innerHTML = "Voto registrado: Bombardilo Crocodilo";
        foto.src = "https://media.tenor.com/H5NEprNqlfAAAAAi/crocodile-who-likes-to-bomb.gif";
        som3.play();

    } else if (numero == "0047") {
        resultado.innerHTML = "Voto registrado: Donald John Trump";
        foto.src = "https://media1.tenor.com/m/QmCzmXP_tssAAAAd/donald-trump-mad.gif";
        som4.play();

    } else if (numero == "2014") {
        resultado.innerHTML = "Voto registrado: Chocola";
        foto.src = "https://media1.tenor.com/m/QcCJH0-QFpYAAAAd/meme.gif";
        som8.play();

    } else if (numero == "2114") {
        resultado.innerHTML = "Voto registrado: Vanilla";
        foto.src = "https://media1.tenor.com/m/WJG0Nha6zNsAAAAC/neko-para-vanilla.gif";
        som8.play();

    } else if (numero == "1628") {
        resultado.innerHTML = "Voto registrado: Enaldinho";
        foto.src = "https://media1.tenor.com/m/ugMCQsQI1AoAAAAC/enaldinho.gif";
        som7.play();

    } else if (numero == "5656") {
        resultado.innerHTML = "Voto registrado: Enéas Carneiro";
        foto.src = "https://preview.redd.it/cara-eu-tava-parando-para-pensar-demon-slayer-se-passa-na-v0-r23mq2jxxvgg1.jpeg?auto=webp&s=b93d2608b655fe70679ad02e8c10f1721acb545d";
        som.play();

    } else if (numero == "6767") {
        resultado.innerHTML = "Voto registrado: Verity";
        foto.src = "https://media1.tenor.com/m/gquZtEOBlyYAAAAd/verity-edit.gif";
        som7.play();

    } else if (numero == "0670") {
        resultado.innerHTML = "Voto registrado: Obesity";
        foto.src = "https://media1.tenor.com/m/yI63DvieAIgAAAAC/verity-minecraft-verity.gif";
        som7.play();


// Lista de candidatos extra Luis
    } else if (numero == "1984") {
        resultado.innerHTML = "Voto registrado: Freddy Fazbear";
        foto.src = "https://media1.tenor.com/m/q6_coxgIG2sAAAAC/daym.gif";
        som.play();

    } else if (numero == "0011") {
        resultado.innerHTML = "Voto registrado: Pinkie Pie";
        foto.src = "https://media1.tenor.com/m/GVk5mAsHp8cAAAAC/mlp-pinkie-pie.gif";
        som.play();

    } else if (numero == "2024") {
        resultado.innerHTML = "Voto registrado: Herobrine";
        foto.src = "https://media.tenor.com/eKD4UTHXTCUAAAAi/herobrine-minecraft.gif";
        som.play();

    } else if (numero == "0069") {
        resultado.innerHTML = "Voto registrado: Jenny";
        foto.src = "https://media1.tenor.com/m/gFiu3d1O59EAAAAC/funny-jokes.gif";
        som.play();

    } else if (numero == "2006") {
        resultado.innerHTML = "Voto registrado: Shuake";
        foto.src = "https://media1.tenor.com/m/lS0wCFg-SfkAAAAd/shuake-akeshu.gif";
        som5.play();

    } else if (numero == "2000") {
        resultado.innerHTML = "Voto registrado: Mogeko";
        foto.src = "https://media1.tenor.com/m/YDNGYImRUFIAAAAC/moge-ko-mogeko.gif";
        som.play();

    } else if (numero == "2025") {
        resultado.innerHTML = "Voto registrado: Haru Urara";
        foto.src = "https://media1.tenor.com/m/FCT9oPcObbgAAAAC/uma-musume-uma.gif";
        som.play();

    } else if (numero == "0001") {
        resultado.innerHTML = "Voto registrado: Number One!";
        foto.src = "https://media1.tenor.com/m/zoiDmNqOs7wAAAAC/we-are-number-one-robbie-rotten.gif";
        som.play();

    } else if (numero == "0002") {
        resultado.innerHTML = "Voto registrado: Duduo";
        foto.src = "https://media1.tenor.com/m/X9rYudwnV5IAAAAC/pokemon-horizons-episode-137.gif";
        som.play();

    } else if (numero == "0003") {
        resultado.innerHTML = "Voto registrado: Tricolor";
        foto.src = "https://media1.tenor.com/m/gttAto9CXiAAAAAC/s%C3%A3o-paulo-spfc.gif";
        som.play();

    } else if (numero == "0004") {
        resultado.innerHTML = "Voto registrado: Quatro-Braços";
        foto.src = "https://media1.tenor.com/m/Q6I_9Gj_WOUAAAAd/devia-ter-sido-eu-ben-10.gif";
        som.play();

    } else if (numero == "0005") {
        resultado.innerHTML = "Voto registrado: Quintessential Quintuplets";
        foto.src = "https://media1.tenor.com/m/0rWtmhvKvZMAAAAd/the-quintessential-quintuplets-edit.gif";
        som.play();

    } else if (numero == "0006") {
        resultado.innerHTML = "Voto registrado: Momo Ayase";
        foto.src = "https://media.tenor.com/KQisIjmDrD0AAAAM/momo-ayase.gif";
        som.play();

    } else if (numero == "0007") {
        resultado.innerHTML = "Voto registrado: Umeneko";
        foto.src = "https://media.tenor.com/8uFrBY6GRXkAAAAM/chainsmoker-cat.gif";
        som.play();

    } else if (numero == "0008") {
        resultado.innerHTML = "Voto registrado: Matikanetanhouser";
        foto.src = "https://media.tenor.com/meVM6XcqEDEAAAAm/mambo-matikanetannhauser.webp";
        som.play();

    } else if (numero == "0009") {
        resultado.innerHTML = "Voto registrado: Yaoi";
        foto.src = "https://media.tenor.com/XhZG-B3uQ6gAAAAM/gay.gif";
        som.play();

    } else if (numero == "0010") {
        resultado.innerHTML = "Voto registrado: Astolfo";
        foto.src = "https://media.tenor.com/ExvxtJMqUzwAAAAM/astolfo-dance-anime.gif";
        som.play();

    } else if (numero == "0011") {
        resultado.innerHTML = "Voto registrado: Friren";
        foto.src = "https://media.tenor.com/-OTGAF9DKOcAAAAM/frieren-frieren-beyond-journey%27s-end.gif";
        som.play();

    } else if (numero == "0012") {
        resultado.innerHTML = "Voto registrado: Gay Sukuna";
        foto.src = "https://media.tenor.com/1oLrPuyCj1QAAAAM/sukuna-chan.gif";
        som.play();

    } else if (numero == "0014") {
        resultado.innerHTML = "Voto registrado: Renan Santos";
        foto.src = "https://media.tenor.com/-_2baT-d6d4AAAAM/renan-santos.gif";
        som.play();

    } else if (numero == "0016") {
        resultado.innerHTML = "Voto registrado: Gay Sukuna";
        foto.src = "https://media.tenor.com/WfqkollmqXYAAAA1/danganronpa-kyoko-kirigiri.webp";
        som.play();

    } else if (numero == "0017") {
        resultado.innerHTML = "Voto registrado: One Piece";
        foto.src = "https://media.tenor.com/klq1P9CWBPAAAAAM/one-piece.gif";
        som.play();

    } else if (numero == "0018") {
        resultado.innerHTML = "Voto registrado: Balde Basico";
        foto.src = "https://media.tenor.com/5g5B7sRyiX8AAAAm/baldi.webp";
        som.play();

    } else if (numero == "0019") {
        resultado.innerHTML = "Voto registrado: Bad Piggie";
        foto.src = "https://media.tenor.com/gMy2keItKAsAAAAM/%D0%BF%D0%BE%D0%B4%D1%86%D0%B5%D1%82%D0%BA%D0%BE-%D1%81%D0%B5%D0%B9%D0%BB%D0%BE%D1%80.gif";
        som.play();

    } else if (numero == "0020") {
        resultado.innerHTML = "Voto registrado: Steel BallRun";
        foto.src = "https://media.tenor.com/JZ0D0KLFyiAAAAAM/oxfrz-sbr.gif";
        som.play();

    } else if (numero == "0021") {
        resultado.innerHTML = "Voto registrado: Donnut";
        foto.src = "https://media.tenor.com/ql5fVWrpU9AAAAAM/kakyoin-noriaki-cherry.gif";
        som.play();

    } else if (numero == "0023") {
        resultado.innerHTML = "Voto registrado: Polnareff";
        foto.src = "https://media.tenor.com/boDJ0oOaaxoAAAAM/jjba-polnareff.gif";
        som.play();

    } else if (numero == "0024") {
        resultado.innerHTML = "Voto registrado: Frieza TrueForm";
        foto.src = "https://media.tenor.com/LFfL25tT8OMAAAAM/frieza.gif";
        som.play();

    } else if (numero == "0025") {
        resultado.innerHTML = "Voto registrado: Goku Bailando";
        foto.src = "https://media.tenor.com/IwYoVGRVB4QAAAA1/goku-and-vegete-dancing-dragon-ball-characters-dancing-nosolohit.webp";
         som.play();

    } else if (numero == "0026") {
        resultado.innerHTML = "Voto registrado: MijoBlast";
        foto.src = "https://media.tenor.com/o2JFNuSt324AAAAM/vegito-cinema-vegito.gif";
         som.play();
 
    } else if (numero == "0027") {
        resultado.innerHTML = "Voto registrado: Cara de Bunda";
        foto.src = "https://media.tenor.com/jmFWlFN4emEAAAAM/buttchinnn.gif";
         som.play();
  
    } else if (numero == "0028") {
        resultado.innerHTML = "Voto registrado: Saitama";
        foto.src = "https://media.tenor.com/SNG4vEcabJoAAAAM/saitama-one-punch-man.gif";
         som.play();
    
    } else if (numero == "0029") {
        resultado.innerHTML = "Voto registrado: Olha a Pedra";
        foto.src = "https://media1.tenor.com/m/kiXNs-WX3fwAAAAC/naruto-naruto-shippuden.gif";
         som.play();
    
    } else if (numero == "0030") {
        resultado.innerHTML = "Voto registrado: Judeu";
        foto.src = "https://media1.tenor.com/m/aUVAXFim3HYAAAAC/xaemyato.gif";
         som9.play();
     
// Voto nulo
    } else {
        resultado.innerHTML = "Candidato não adicionado (ainda)";
        foto.src = "https://media1.tenor.com/m/npF3eS-0eM4AAAAC/i-am-steve-minecraft.gif";
        som.play();
    }

    retrato.classList.toggle("has-photo", Boolean(foto.getAttribute("src")));
}


function corrigir() {
    document.getElementById("numero").value = "";
    document.getElementById("resultado").innerHTML = "";
    document.getElementById("foto").removeAttribute("src");
    document.getElementById("retrato").classList.remove("has-photo");
}


function branco() {
    document.getElementById("resultado").innerHTML = "Voto em branco";
    document.getElementById("foto").removeAttribute("src");
    document.getElementById("retrato").classList.remove("has-photo");
    new Audio(`${caminhoSons}urna.mp3`).play();
}