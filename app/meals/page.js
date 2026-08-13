import Link from 'next/link'
import { Suspense } from 'react'
import classes from './meals.module.css'
import MealsGrid from '@/components/meals/meals-grid'
import { getMeals } from '@/lib/meals'


async function Meals(){

      const meals =  await getMeals();
       return <MealsGrid meals={meals} />
  
}
export default function MealPage() {

  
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
              <Suspense fallback = {<p className={classes.loading}>Loading Meals...</p>}>
                <Meals/>
              </Suspense>
               
            </main>
        </>
    );
}