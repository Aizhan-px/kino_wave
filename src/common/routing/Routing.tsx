import {Navigate, Route, Routes} from 'react-router-dom'
import {MainPage} from "@/app/ui/MainPage/Main.tsx";
import {PageNotFound} from "@/common/components";
import {SearchPage} from "@/pages/Search/SearchPage.tsx";
import Favorites from "@/pages/Favorits/Favorites.tsx";
import {CategoryPage} from "@/pages/CategoryPage/CategoryPage.tsx";
import {MovieDetailsPage} from "@/pages/MovieDetails/MovieDetailsPage.tsx";
import {FilteredPage} from "@/pages/FilteredPage/FilteredPage.tsx";
import {Path} from"@/common/routing/paths"


export const Routing = () => (
    <Routes>
        <Route path={Path.MainPage} element={<MainPage />} />

        <Route path="/category" element={<Navigate to="/category/popular" replace />}/>

        <Route path={Path.Category} element={<CategoryPage />}/>
        <Route path={Path.Favorites} element={<Favorites />} />
        <Route path={Path.SearchPage} element={<SearchPage />}/>
        <Route path={Path.Movie} element={<MovieDetailsPage />} />
        <Route path={Path.Filtered} element={<FilteredPage/>} />

        <Route path={Path.NotFound}   element={<PageNotFound />}/>
    </Routes>
)