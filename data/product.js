 export function getProduct(productId) {
    let matchingProduct;
    products.forEach((product) => {
        if (product.id === productId) {
            matchingProduct = product;
        }
    });

    return matchingProduct;
}

export const products = [
    {
        id: "e43638ce-6aa0-4b85-b27f-e1d07eb678c6",
        image: "Photo/Products/b11afd08-92b2-4677-bc8e-fe77fa59ee0f.jpg",
        name: "Swiss Dasmark Fabrics",
        price: 8000 
    },

    {
        id: "15b6fc6f-327a-4ec4-896f-486349e85a3d",
        image: "Photo/Products/55720c07-9f90-4e74-bf47-b1a37ea28fba.jpg",
        name: "Italian Cashmere",
        price: 5000 
    },

    {
        id: "83d4ca15-0f35-48f5-b7a3-1ea210004f2e",
        image: "Photo/Products/BDEU2030.JPG",
        name: "Suiting Chairman",
        price: 3800
    },

    {
        id: "54e0eccd-8f36-462b-b68a-8182611d9add",
        image: "Photo/Products/DBSW5432.JPG",
        name: "Feltex Cotton",
        price: 5000
    },

    {
        id: "3ebe75dc-64d2-4137-8860-1f5a963e534b",
        image: "Photo/Products/our.JPG",
        name: "Swiss Cotton",
        price: 8000
    },

    {
        id: "8c9c52b5-5a19-4bcb-a5d1-158a74287c53",
        image: "Photo/Products/WCPA6726.JPG",
        name: "Premium Fabrics",
        price: 6800
    },

    {
        id: "dd82ca78-a18b-4e2a-9250-31e67412f98d",
        image: "Photo/Products/out-5.JPG",
        name: "Bridal Wears",
        price: 25000
    },

    {
        id: "77919bbe-0e56-475b-adde-4f24dfed3a04",
        image: "Photo/Products/0d8dbc4c-17e6-4017-95ed-9994f154d92f.jpg",
        name: "Gown",
        price: 6000 
    },

    {
        id: "3fdfe8d6-9a15-4979-b459-585b0d0545b9",
        image: "Photo/Products/ceo.jpg",
        name: "Jumpsuit",
        price: 12000
    },

     { 
        id: "58b4fc92-e98c-42aa-8c55-b6b79996769a",
         image: "Photo/Products/6b935ef5-c512-4f05-a28a-203fec308525.jpg",
        name: "Dinner Gowns",
        price: 15000
     },

     {
        id: "5968897c-4d27-4872-89f6-5bcb052746d7",
        image: "Photo/Products/outfit2.jpg",
        name: "Jumpsuit",
        price: 12000
     },
             
     {
        id: "aad29d11-ea98-41ee-9285-b916638cac4a",
        image: "Photo/Products/IMG_E3193.JPG",
        name: "African Print Gown",
        price: 9000
     }
]

               
// Lightweight category mapping based on the products currently in the catalogue.
export function getProductCategory(product) {
  const name = (product?.name || '').toLowerCase();
  if (/fabric|cashmere|cotton|wool|chairman|suiting|dasmark|material/.test(name)) return 'fabrics';
  if (/bridal|gown|jumpsuit|ladies|dress|wear/.test(name)) return 'womenswear';
  if (/dinner|occasion|bridal/.test(name)) return 'occasionwear';
  if (/jewel|cufflink|shoe|bag|accessor/.test(name)) return 'accessories';
  return 'womenswear';
}
