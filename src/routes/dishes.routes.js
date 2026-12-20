import { Router } from "express";
import knex from "../database/knex.js";

export const dishesRoutes = Router();

dishesRoutes.get("/", async (request, response) => {
  const { category } = request.query;

  const query = knex("dishes").orderBy("id");
  if (category) query.where({ category });

  const dishes = await query;
  response.json(dishes);
});

dishesRoutes.get("/:id", async (request, response) => {
  const dish = await knex("dishes").where({ id: request.params.id }).first();

  if (!dish) {
    return response.status(404).json({ message: "Prato não encontrado" });
  }

  response.json(dish);
});