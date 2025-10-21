import { Grid, Typography } from '@mui/material'
import ProductListItem from './ProductListItem'
import { productsArray } from 'utils/productsArray'
// console.log(productsArray)

type Props = {}
const ProductsList = (props: Props) => {
    return (
        <>
            <Typography
                variant="h4"
                component="h1"
                sx={{
                    marginBottom: '30px',
                }}
            >
                List of Products
            </Typography>
            <Grid container spacing={4}>
                {productsArray.map(
                    ({ id, title, description, capacity, price, type }) => (
                        <Grid key={id} size={{ xs: 12, sm: 6, md: 4 }}>
                            {
                                <ProductListItem
                                    title={title}
                                    description={description}
                                    capacity={capacity}
                                    type={type}
                                    price={price}
                                />
                            }
                        </Grid>
                    )
                )}
            </Grid>
        </>
    )
}
export default ProductsList
