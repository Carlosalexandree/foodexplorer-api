export async function seed(knex) {
  await knex("dishes").del();

  await knex("dishes").insert([
    { id: 1, category: "refeicoes", title: "Salada Ravanello", description: "Rabanetes, folhas verdes e molho agridoce salpicados com gergelim.", price: 49.97, image: "salada-ravanello.png" },
    { id: 2, category: "refeicoes", title: "Spaguetti Gambe", description: "Massa fresca com camarões e pesto.", price: 79.97, image: "spaguetti-gambe.png" },
    { id: 3, category: "refeicoes", title: "Torradas de Parma", description: "Presunto de parma e rúcula em um pão com fermentação natural.", price: 25.97, image: "torradas-de-parma.png" },
    { id: 4, category: "refeicoes", title: "Salada Molla", description: "Massa fresca com camarões e pesto.", price: 79.97, image: "salada-molla.png" },
    { id: 5, category: "sobremesas", title: "Prugna Pie", description: "Torta de ameixa com massa amanteigada, polvilho em açúcar.", price: 79.97, image: "prugna-pie.png" },
    { id: 6, category: "sobremesas", title: "Peachy pastrie", description: "Delicioso folheado de pêssego com folhas de hortelã.", price: 32.97, image: "peachy-pastrie.png" },
    { id: 7, category: "sobremesas", title: "Macarons", description: "Farinha de amêndoas, manteiga, claras e açúcar.", price: 79.97, image: "macarons.png" },
    { id: 8, category: "sobremesas", title: "Bolo de damasco", description: "Damascos frescos em uma massa sem glúten.", price: 19.97, image: "bolo-de-damasco.png" },
    { id: 9, category: "bebidas", title: "Espresso", description: "Café cremoso feito na temperatura ideal.", price: 15.97, image: "espresso.png" },
    { id: 10, category: "bebidas", title: "Suco de maracujá", description: "Suco de maracujá gelado, cremoso, docinho.", price: 13.97, image: "suco-de-maracuja.png" },
    { id: 11, category: "bebidas", title: "Tê d'autunno", description: "Chá de anis, canela e limão. Sirva o outono italiano.", price: 19.97, image: "te-dautunno.png" },
    { id: 12, category: "bebidas", title: "Pomo bourbon", description: "Maçã, whisky, canela. On the rocks.", price: 79.97, image: "pomo-bourbon.png" },
  ]);
}