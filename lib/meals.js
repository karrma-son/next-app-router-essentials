import sql from 'better-sqlite3';

const db = sql('meals.db');

export async function getMeals(){
    await new Promise((resolve) => setTimeout(resolve, 2000)); // fake delay and promise example
    // throw new Error("Loading failed!");
    return db.prepare('SELECT * FROM meals').all();  // .run() to insert data .all() to fetch data .get() for single row 
}

export function getMeal(slug) {
    return db.prepare('SELECT * FROM meals WHERE slug = ?').get(slug);
}