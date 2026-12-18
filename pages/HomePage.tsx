import Home from "../components/Home/Home";
import ProductSection from "../components/ProductSection/ProductSection";
import BrowseStyle from "../components/BrowseStyle/BrowseStyle";
import { newProductCardData, statData, styleCategories, topProductCardData} from "../data";

const HomePage=()=>{
    return <>
        <Home stats={statData}/>
        <ProductSection title='NEW ARRIVALS' products={newProductCardData} />
        <ProductSection title='TOP SELLING' products={topProductCardData} />
        <BrowseStyle subtitle='BROWSE BY dress STYLE' categories={styleCategories}/>
    </>
}
export default HomePage;