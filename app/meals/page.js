import Link from 'next/link'
import classes from './meals.module.css'
import MealsGrid from '@/components/meals/meals-grid'
import { getMeals } from '@/lib/meals'

export default async function MealPage() {
 const meals =  await getMeals();
  
  
    return (
        <>
            <header className={classes.header}>
                <h1>
                    Delicious Meals, created {''}
                    <span className={classes.highlight}>by you</span>
                </h1>
                <p>
                    Choose your favorite recipe to cook for yourself.
                </p>
                <p className={classes.cta}>
                    <Link href='/meals/share'  >
                        Share your favorite {''}
                        <span className={classes.highlight2}>recipe</span>

                    </Link>
                </p>
            </header>
            <main className={classes.main}>
                <MealsGrid meals={meals} />
            </main>
        </>
    );
}