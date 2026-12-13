import { PrismaClient } from "@prisma/client"; import bcrypt from "bcryptjs";
const db = new PrismaClient();
const rows: [string,string,string,number,number,number,number,number,string,any,string,string,number][] = [
 ["Sea-Facing 3BHK, Carter Road","Mumbai","Bandra West",52000000,3,3,1650,6,"West","SEMI_FURNISHED","Apartment","Verified Resale",14],
 ["Garden Villa with Private Lawn","Bengaluru","Whitefield",38500000,4,4,3200,4,"East","FULLY_FURNISHED","Villa","Price Drop",0],
 ["Skyline 4BHK Penthouse","Gurugram","Golf Course Road",91000000,4,5,4100,3,"North","FULLY_FURNISHED","Penthouse","New Listing",32],
 ["Heritage Bungalow near Lodhi Garden","New Delhi","Jor Bagh",240000000,5,6,6000,22,"South","SEMI_FURNISHED","Bungalow","Verified Resale",0],
 ["Lake-View 2BHK, Ready to Move","Hyderabad","Gachibowli",11800000,2,2,1280,7,"East","UNFURNISHED","Apartment","Price Drop",9],
 ["Modern 3BHK near Koregaon Park","Pune","Koregaon Park",23500000,3,3,1900,5,"North-East","SEMI_FURNISHED","Apartment","New Listing",6]];
async function main(){
 await db.user.upsert({where:{email:process.env.SEED_ADMIN_EMAIL!},update:{},create:{name:"Admin",email:process.env.SEED_ADMIN_EMAIL!,role:"ADMIN",passwordHash:await bcrypt.hash(process.env.SEED_ADMIN_PASSWORD!,12)}});
 await db.user.upsert({where:{email:"user@test.com"},update:{},create:{name:"Test User",email:"user@test.com",passwordHash:await bcrypt.hash("User@12345",12)}});
 for(const [i,r] of rows.entries()){ const [title,city,location,price,bed,bath,area,age,facing,furnishing,type,badge,floor]=r;
  const slug=title.toLowerCase().replace(/[^a-z0-9]+/g,"-")+"-"+city.toLowerCase().replace(/\s/g,"");
  await db.property.upsert({where:{slug},update:{},create:{title,slug,city,location:`${location}, ${city}`,price,pricePerSqFt:Math.round(price/area),bedrooms:bed,bathrooms:bath,areaSqFt:area,carpetAreaSqFt:Math.round(area*.82),propertyAge:age,floor,facing,furnishing,propertyType:type,badge,parking:bed>3?3:2,reraId:`RERA/${city.slice(0,3).toUpperCase()}/${2019+i}/0${i}41`,
   description:`A well-kept ${type.toLowerCase()} in ${location} with clear title, society NOC and ready documentation for a smooth resale transfer.`,
   floorPlan:`https://picsum.photos/seed/fp${i}/1200/800`,images:[1,2,3].map(n=>`https://picsum.photos/seed/rp${i}${n}/1200/800`),features:["Clubhouse","Power backup","24x7 security","Covered parking","Gym","Landscaped garden"]}});}
}
main().finally(()=>db.$disconnect());
