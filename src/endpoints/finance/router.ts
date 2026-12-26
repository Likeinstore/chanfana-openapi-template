import { Hono } from "hono";

const financeRouter = new Hono<{ Bindings: Env }>();

// Listar agregados
financeRouter.get("/agregados", async (c) => {
  const result = await c.env.DB
    .prepare("SELECT * FROM agregados ORDER BY nome")
    .all();

  return c.json({
    success: true,
    data: result.results,
  });
});

// Consultar fechamentos semanais
financeRouter.get("/fechamentos", async (c) => {
  const result = await c.env.DB
    .prepare(`
      SELECT
        f.*,
        a.nome AS agregado
      FROM fechamentos_semanais f
      JOIN agregados a ON a.id = f.agregado_id
      ORDER BY f.ano DESC, f.mes DESC, f.semana DESC
    `)
    .all();

  return c.json({
    success: true,
    data: result.results,
  });
});

// Resumo mensal
financeRouter.get("/resumo/mensal", async (c) => {
  const result = await c.env.DB
    .prepare("SELECT * FROM resumo_mensal_agregados ORDER BY ano DESC, mes DESC")
    .all();

  return c.json({
    success: true,
    data: result.results,
  });
});

// Resumo anual
financeRouter.get("/resumo/anual", async (c) => {
  const result = await c.env.DB
    .prepare("SELECT * FROM resumo_anual_agregados ORDER BY ano DESC")
    .all();

  return c.json({
    success: true,
    data: result.results,
  });
});

// Resumo geral da LITRA
financeRouter.get("/resumo/geral", async (c) => {
  const result = await c.env.DB
    .prepare("SELECT * FROM resumo_geral_litra ORDER BY ano DESC")
    .all();

  return c.json({
    success: true,
    data: result.results,
  });
});

export { financeRouter };
