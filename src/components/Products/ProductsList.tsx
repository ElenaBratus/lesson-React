import { Grid, Typography } from '@mui/material'
import ProductListItem from './ProductListItem'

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
                <Grid size={{ xs: 12, sm: 6, md: 4 }}>
                    <ProductListItem
                        title="iPhone 15 Pro"
                        description="This is iPhone 15 Pro"
                        capacity="128"
                        type="phone"
                        price={1000}
                    />
                </Grid>
                <Grid size={{ xs: 12, sm: 6, md: 4 }}>
                    <ProductListItem
                        title="iPhone 16 Pro"
                        description="This is iPhone 16 Pro"
                        capacity="256"
                        type="phone"
                        price={1500}
                    />
                </Grid>
                <Grid size={{ xs: 12, sm: 6, md: 4 }}>
                    <ProductListItem
                        title="iPhone 13 Pro"
                        description="This is iPhone 13 Pro"
                        capacity="128"
                        type="phone"
                        price={500}
                    />
                </Grid>
            </Grid>
        </>
    )
}
export default ProductsList
