"use client";
import React, { useState, useEffect } from "react"; import { createClient } from "@supabase/supabase-js";
type Testimonial = { id: number; name: string; message: string; };
const supabaseClient = createClient( process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY! );
export default function LargeTestimonial() { const [data, setData] = useState<Testimonial[]>([]); useEffect(() => { const fetchTestimonials = async () => { const { data, error } = await supabaseClient .from("testimonials") .select("*");
if (error)  { 
    console.error(error); 
  } else { 
    setData(data as Testimonial[]); 
  } 
};
fetchTestimonials(); }, []); return ( <div> {data.map((t: Testimonial) => ( <div key={t.id}> <h3>{t.name}</h3> <p>{t.message}</p> </div> ))} </div> ); }