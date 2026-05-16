const texto = document.getElementById("texto");
const menu = document.getElementById("menu");
const conteudo = document.getElementById("conteudo");

function mostrarMensagem(numero){

menu.classList.add("hidden");

conteudo.classList.remove("hidden");

/* OPÇÃO 1 */

if(numero === 1){

texto.innerHTML = `  

<h2>Textinho 💖</h2>  

<p>  
Hoje dia 16/05/2026 meu amor estamos mais um mês juntos,  
e com esse são 5...  
então gostaria de agradecer por ter você do meu lado  
e por ser essa garotinha incrível que você é.  
</p>  

<p>  
Me desculpe por ser um liso e não estar trabalhando ainda  
pra começar a investir no nosso futuro  
e te presentear com agradinhos que eu sei que você ia adorar,  
mas estou dando meu melhor  
para isso ser uma realidade MUITO próxima.  
</p>  

<p>  
Vai ter aliança,  
flores,  
chocolates,  
tudo que uma princesa igual você merece  
e muito mais.  
</p>  

<p>  
Mas também sei que não são só presentes que importam,  
é também demonstrar  
e fazer você se sentir confortável.  
</p>  

<p>  
Amor eu prometo que vou fazer de você  
a garota mais feliz do mundo.  
</p>  

<p>  
Eu te amo muito  
e quero viver o resto da minha vida ao seu lado minha atípica.  
</p>  

<p>  
Você me faz acordar todo dia motivado pra ser alguém  
e me faz todo dia querer ser alguém melhor.  
</p>  

<p>  
Muito obrigado por existir,  
e de verdade,  
eu disse e repito:  
não tem coisa melhor nessa vida pra mim  
do que ser seu namorado.  
</p>  

<p>  
Eu não só te amo,  
eu amo namorar você.  
</p>  

<p>  
É um amor sem fim,  
e quero que sinta o mesmo:  
que não só me ame  
mas também ame namorar comigo.  
</p>  

<p>  
Então vou fazer de tudo pra cuidar de você  
e garantir que sejamos felizes para sempre.  
</p>  

<p>  
Nossa história está só começando,  
ainda tem muito tempo pela frente.  
</p>  

<p>  
Ainda tem tempo pra você decidir  
se quer estudar ou ficar em casa,  
se quer trabalhar  
ou viver no conforto.  
</p>  

<p>  
Mas comigo sempre terá a opção  
de estar tranquila,  
segura  
e protegida.  
</p>  

<p>  
Eu te amo meu amor ❤️  
</p>  

`;

}

/* OPÇÃO 2 */

else if(numero === 2){

texto.innerHTML = `  

<h2>Crônicas para meu amor 📖</h2>  

<h3>O som da notificação</h3>  

<p>  
Todos os dias acordo antes do meu alarme tocar,  
pois sempre tem uma notificação que cai ao raiar do dia  
e me desperta do meu sono.  
</p>  

<p>  
Notificação essa de som peculiar  
que quando não estou dormindo,  
aguardo ansiosamente para escutá-la durante todo o meu dia,  
pois me desperta sensação de felicidade.  
</p>  

<p>  
Essa notificação é muito importante,  
pois vem de alguém muito especial.  
</p>  

<p>  
A escolha do som dessa notificação  
veio de uma ideia que tive  
para diferenciar a notificação de outras comuns.  
</p>  

<p>  
Tinha que ser o mais extravagante  
e peculiar possível  
para que quando chegasse,  
eu soubesse na hora de quem veio a notificação.  
</p>  

<p>  
Faz mais ou menos quatro meses  
que eu escuto essa notificação,  
e sempre a ansiedade  
e a emoção são as mesmas.  
</p>  

<p>  
Hoje,  
não consigo imaginar um dia sequer  
sem ouvir o som dessa notificação.  
</p>  

<p>  
Tornou-se o meu motivo  
para não desistir  
e seguir correndo atrás dos meus sonhos.  
</p>  

<p>  
Pois sei que no futuro  
vai valer a pena  
ter passado por tantas coisas.  
</p>  

<p>  
Sempre me dá um aperto no coração  
quando estou em lugares  
que tenho que colocar no silencioso.  
</p>  

<p>  
Sempre que não escuto,  
sinto falta,  
e fico ansioso  
me perguntando quando vou escutar novamente.  
</p>  

<p>  
O som da notificação  
já faz parte da minha rotina.  
</p>  

<p>  
E se tudo der certo,  
esse som vai se perpetuar  
até o fim da minha vida.  
</p>  

<p>  
Pois sem esse som,  
talvez todos os outros sons diários  
perderiam o sentido.  
</p>  

<p>  
By: Igor de Sousa Silva 💕  
</p>  

`;

}

/* OPÇÃO 3 */

else if(numero === 3){

texto.innerHTML = `  

<h2>Momentos e datas 📸</h2>  

<p>  
25/04/2026 - Dia do nosso primeiro encontro pessoalmente  
</p>  

<p>  
02/05/2026 - Nossa primeira ida ao shopping juntos  
</p>  

<p>  
10/05/2026 - Nosso segundo encontro e nosso primeiro abraço  
</p>  

<p>  
16/12/2025 - Dia que começamos nossa linda história ❤️  
</p>  

<div class="galeria">  

  <img src="https://i.imgur.com/xmTLSaT.jpeg">  

  <img src="https://i.imgur.com/MKMLFlb.jpeg">  

  <img src="https://i.imgur.com/I3fbkpr.jpeg">  

  <img src="https://i.imgur.com/q3TXwDw.jpeg"> 
  <video controls>
  <source src="https://files.catbox.moe/lm185y.mp4" type="video/mp4">
</video>

<video controls>
  <source src="https://files.catbox.moe/hgwzqo.mp4" type="video/mp4">
</video>

</div>  

<p style="margin-top:20px;">  
Quando será nosso primeiro beijo em? 💖  
tô ansioso meu amor.  
</p>  

`;

}

/* OPÇÃO 4 */

else if(numero === 4){

texto.innerHTML = `  

<h2>Até logo meu amor 💌</h2>  

<p>  
Obrigado por visitar esse pequeno cantinho feito com carinho.  
</p>  

<p>  
Eu te amo muito,  
tenha um ótimo dia ❤️  
</p>  

`;

}

}

function voltarMenu(){

conteudo.classList.add("hidden");

menu.classList.remove("hidden");

}

const musica = document.getElementById("musica");

musica.volume = 0.15;