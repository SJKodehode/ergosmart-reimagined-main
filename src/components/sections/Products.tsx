import { Image } from "@heroui/react";
import { motion } from "framer-motion";
import React, { memo } from "react";
import productCollection from '@/assets/resized/product-collection.jpg';
import washcloth1 from "@/assets/resized/washcloth-1.jpg";
import washcloth2 from "@/assets/resized/washcloth-2.jpg";
import washcloth3 from "@/assets/resized/washcloth-3.jpg";
import washcloth4 from "@/assets/resized/washcloth-4.jpg";
import washcloth5 from "@/assets/resized/washcloth-5.jpg";
import washcloth6 from "@/assets/resized/washcloth-6.jpg";
import washcloth7 from "@/assets/resized/washcloth-7.jpg";
import washcloth8 from "@/assets/resized/washcloth-8.jpg";
import washcloth9 from "@/assets/resized/washcloth-9.jpg";
import washcloth10 from "@/assets/resized/washcloth-10.jpg";

// Predefine the image list outside of the component.  This avoids re‑creating
// the array on every render and helps memoisation.
const IMGS = [washcloth1, washcloth2, washcloth3, washcloth4, washcloth5, washcloth6, washcloth7, washcloth8, washcloth9, washcloth10];

const Products: React.FC = () => {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Våre produkter</h2>
          <p className="text-base md:text-lg max-w-3xl mx-auto text-muted-foreground">
            Spesialdesignede ergonomiske håndklær utviklet for helsesektoren med strategisk 
            plasserte gripehåndtak og forsterkede sømmer.
          </p>
        </motion.div>
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl mx-auto"
          >
               <Image
                 src={productCollection}
                 alt="ErgoSmart produktsamling"
                 className="rounded-2xl shadow-2xl opacity-100"
                 classNames={{
                   wrapper: "w-full"
                 }}
                 /* Eagerly load the first large product image since it is
                    above the fold in most viewport sizes. */
                 loading="eager"
                 fetchPriority="high"
               />
        </motion.div>


        <div className="grid grid-cols-3 gap-2 md:gap-8 xl:mt-3 mt-16">
               {IMGS.slice(0, 9).map((src, index) => (
            <motion.div
            key={index}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            >
                   <Image
                     src={src}
                     alt={`ErgoSmart produkt ${index + 1}`}
                     className="rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 opacity-100"
                     classNames={{
                       wrapper: "w-full aspect-rectangle"
                     }}
                     /* Lazy load product thumbnails to reduce the amount
                        of network requests on initial page load. */
                     loading="lazy"
                   />
            </motion.div>
          ))}
          </div>
             </div>
           </div>
         </section>
       );
     } 

// Memoise the Products section to avoid re‑rendering when parent components
// update.  Export both named and default versions.
export const ProductsMemo = memo(Products);
export { ProductsMemo as Products };
export default ProductsMemo;