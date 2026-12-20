export async function up(knex) {
  await knex.schema.createTable("dishes", (table) => {
    table.increments("id");
    table.text("category").notNullable();
    table.text("title").notNullable();
    table.text("description").notNullable();
    table.decimal("price", 10, 2).notNullable();
    table.text("image");
    table.timestamp("created_at").defaultTo(knex.fn.now());
  });
}

export async function down(knex) {
  await knex.schema.dropTable("dishes");
}