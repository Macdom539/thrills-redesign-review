 export const deliveryOptions = [
    {
    id: '1',
    deliveryDays: 7,
    price: 0
    },

    {
        id: '2',
        deliveryDays: 3,
        price: 2500
    },

    {
        id: '3',
        deliveryDays: 1,
        price: 2000
    }
]; 

 export function getDeliveryOption(deliveryOptonId) {
    let deliveryOption;
    
    deliveryOptions.forEach((option) => {
      if (option.id === deliveryOptonId) {
        deliveryOption = option;
      }
    }); 
    return deliveryOption || deliveryOptions[0];
}