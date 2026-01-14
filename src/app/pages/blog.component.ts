import { Component, OnInit } from '@angular/core';

interface Post {
  id: number;
  title: string;
  excerpt: string;
  image: string;
  date: string;
  category: string;
}

@Component({
  selector: 'app-blog',
  templateUrl: './blog.component.html',
  styleUrls: ['./blog.component.scss']
})
export class BlogComponent implements OnInit {
  posts: Post[] = [
    {
      id: 1,
      title: "Tendencias Tecnológicas 2026",
      excerpt: "Descubre lo que viene en el mundo de la tecnología y cómo impactará en tu día a día.",
      image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=600&auto=format&fit=crop",
      date: "14 Ene, 2026",
      category: "Tecnología"
    },
    {
      id: 2,
      title: "Guía de Estilo: Men's Fashion",
      excerpt: "Aprende a combinar prendas básicas para lograr un look sofisticado y moderno.",
      image: "https://images.unsplash.com/photo-1490578474895-699cd4e2cf59?q=80&w=600&auto=format&fit=crop",
      date: "12 Ene, 2026",
      category: "Moda"
    },
    {
      id: 3,
      title: "Minimalismo en Accesorios",
      excerpt: "Menos es más. Descubre cómo elegir los accesorios perfectos para elevar tu outfit.",
      image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=600&auto=format&fit=crop",
      date: "10 Ene, 2026",
      category: "Accesorios"
    },
    {
      id: 4,
      title: "El Futuro del E-commerce",
      excerpt: "¿Cómo la IA está transformando la forma en que compramos online? Te lo contamos.",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=600&auto=format&fit=crop",
      date: "08 Ene, 2026",
      category: "Ecommerce"
    }
  ];

  constructor() { }

  ngOnInit(): void {
  }
}
