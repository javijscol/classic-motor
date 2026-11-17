import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AfterViewInit, OnDestroy } from '@angular/core';

@Component({
  imports: [RouterLink],
  standalone: true,
  selector: 'app-home',
  styleUrl: './home.scss',
  templateUrl: './home.html',
})
export class Home implements AfterViewInit, OnDestroy {

  private observador?: IntersectionObserver;

  ngAfterViewInit(): void {

    const elementos = document.querySelectorAll('.aparecer');

    this.observador = new IntersectionObserver((entradas) => {

      entradas.forEach((entrada) => {

        if (entrada.isIntersecting) {

          entrada.target.classList.add('visible');

          this.observador?.unobserve(entrada.target);

        }

      });

    }, {
      threshold: 0.15
    });

    elementos.forEach((elemento) => {
      this.observador?.observe(elemento);
    });

  }

  ngOnDestroy(): void {
    this.observador?.disconnect();
  }

}