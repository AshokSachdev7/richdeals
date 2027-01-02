const topics: [string, string, RegExp][] = [
  ["savings", "Offers, coupons & free samples", /freebies|free-sample|coupon|cashback|supercoin|bank-offer|gift-card|sale|discount|price-history|refund|delivery|flipkart|shopping|\bemi\b/],
  ["kitchen", "Cooking & kitchen appliances", /cook|kitchen|fridge|refrigerator|kettle|mixer|grinder|blender|microwave|oven|fryer|chimney|tawa|pan-|coffee|induction|utensil|roti|curd|lunch-box|water-purifier|dishwasher|toaster/],
  ["climate", "Heating, cooling & air quality", /heater|geyser|\bair-purifier|cooler|\bfans?\b|\bac\b|air-conditioner|humidifier|blanket|immersion/],
  ["tech", "Phones, computers & electronics", /phone|mobile|laptop|monitor|keyboard|mouse|camera|router|wifi|tablet|ipad|watch|earbud|earphone|speaker|bluetooth|tv-|television|soundbar|gaming|charger|usb|power-bank|iphone|smart-|printer|ssd-/],
  ["style", "Clothing, footwear & personal care", /thermal|jacket|shirt|jeans|shoe|sneaker|footwear|bra-|socks|wool|sweater|clothing|wear|coat-|hoodie|skin|hair|trimmer|shaver|sunscreen|makeup|beauty/],
  ["home", "Home, cleaning & furniture", /home|wash|clean|broom|mop-|vacuum|iron-|laundry|table-|desk|chair|sofa|bed|mattress|pillow|curtain|light|bulb|bathroom|towel|inverter|storage|door|decor|carpet/],
  ["outdoors", "Travel, fitness & sport", /travel|luggage|cabin-bag|backpack|suitcase|fitness|gym|workout|yoga|running|cricket|badminton|\bcycle|bike|helmet|treadmill|dumbbell|protein/],
];

export function guideTopic(slug: string) {
  const topic = topics.find(([, , pattern]) => pattern.test(slug));
  return topic ? { id: topic[0], label: topic[1] } : { id: "more", label: "More buying guides" };
}
