
export { cn } from "cn"


export const formatPrice = (price: number) => {
    return new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "EGP",
    }).format(price);
};

export const formatDate = (date: string | Date) => {
    return new Date(date).toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
    });
};


// const renderStars = (rating: number) => {
//   const stars = [];
//   for (let i = 1; i <= 5; i++) {
//     stars.push(
//       <StarIcon
//         key={i}
//         filled={i <= Math.round(rating)}
//         className="w-4 h-4 text-amber-400"
//       />,
//     );
//   }
//   return stars;
// };

