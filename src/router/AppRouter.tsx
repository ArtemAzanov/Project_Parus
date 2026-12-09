import { Route, Routes } from 'react-router-dom';
import MainLayout from '@/layouts/MainLayout/MainLayout';
import Home from '@/pages/Home/Home';
import About from '@/pages/About/About';
import NotFound from '@/pages/NotFound/NotFound';
import CreateCategory from '@/pages/Create/CreateCategory';
import Menu from '@/pages/Menu/Menu';
import CreateProduct from '@/pages/Create/CreateProduct';

const AppRouter = () => {
    return (
        <Routes>
            <Route path="/" element={<MainLayout />}>
                <Route index element={<Menu />} />
                <Route path="about" element={<About />} />
                <Route path="auth" element={<Home />} />
                <Route path="create-category" element={<CreateCategory />} />
                {/* Конкретные пути идут до звездочки! */}
                <Route path="create" element={<CreateProduct />} />
                
                {/* Звездочка ВСЕГДА в самом конце */}
                <Route path="*" element={<NotFound />} />
            </Route>
        </Routes>
    );
};

export default AppRouter;