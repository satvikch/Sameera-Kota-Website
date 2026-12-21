import React from 'react';
import { Hero } from '../components/home/Hero';
import { SymptomPicker } from '../components/home/SymptomPicker';
import { Openings } from '../components/home/Openings';
import { Doctor } from '../components/home/Doctor';
import { Journey } from '../components/home/Journey';
import { Reviews } from '../components/home/Reviews';
import { Visit } from '../components/home/Visit';
import { Seo } from '../components/ui/Seo';
import seo from '../content/data/seo.json';

export const HomePage: React.FC = () => (
  <>
    <Seo title={seo.home.title} description={seo.home.description} path="/" />
    <Hero />
    <SymptomPicker />
    <Openings />
    <Doctor />
    <Journey />
    <Reviews />
    <Visit />
  </>
);
