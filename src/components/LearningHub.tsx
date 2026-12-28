import InstallApp from './InstallApp';
import React from 'react';
import { ArrowRight, CircleDot, Dices, Drama, HeartHandshake, Image as ImageIcon, LogOut, Music, Sparkles, Video, Settings, BookOpen } from 'lucide-react';
import { AcademyUser, LessonModule, UserStats, hasCourseAccess } from '../types';

interface LearningHubProps {
  profile: AcademyUser;
  modules: LessonModule[];
  stats: UserStats;
  onOpenCourse: (courseId: string) => void;
  onLogout: () => void;
  onOpenAdmin: () => void;
}

const additionalCourses = [
  {
    id: 'malabarismo',
    section: 'Artes y recursos creativos',
    title: 'Malabarismo básico',
    description: 'Pelotas, frutas, clavas, diábolo, platos chinos y tu primera rutina.',
    icon: CircleDot,
    color: 'text-brand-blue',
    background: 'bg-brand-blue/10',
    available: true,
    moduleIds: ['malabarismo-intro'],
    plannedLessons: 7,
  },
  {
    id: 'trucos',
    section: 'Artes y recursos creativos',
    title: 'Trucos creativos',
    description: 'Elaboración, estructura y presentación de trucos con propósito.',
    icon: Dices,
    color: 'text-brand-yellow',
    background: 'bg-brand-yellow/10',
    available: false,
  },
  {
    id: 'clown',
    section: 'Artes y recursos creativos',
    title: 'Descubre tu clown',
    description: 'Un recorrido de 21 días para encontrar tu personaje y expresión.',
    icon: Drama,
    color: 'text-brand-red',
    background: 'bg-brand-red/10',
    available: false,
  },
  {
    id: 'evangelismo',
    section: 'Evangelismo y ministerio infantil',
    title: 'Evangelismo creativo',
    description: 'Herramientas visuales y creativas para compartir el mensaje de Jesús.',
    icon: HeartHandshake,
    color: 'text-brand-green',
    background: 'bg-brand-green/10',
    available: true,
    moduleIds: ['evangelismo-intro', 'evangelismo-mod-1', 'evangelismo-mod-2', 'evangelismo-mod-3', 'evangelismo-mod-4'],
    plannedLessons: 7,
  },
  {
    id: 'ia-introduccion',
    section: 'Creatividad digital e inteligencia artificial',
    title: 'Introducción a la IA',
    description: 'Conoce qué es la inteligencia artificial, qué es un prompt y algunas herramientas gratuitas y de pago.',
    icon: Sparkles,
    color: 'text-brand-blue',
    background: 'bg-brand-blue/10',
    available: false,
    cover: 'branding/ia-introduccion.webp',
  },
  {
    id: 'ia-imagenes',
    section: 'Creatividad digital e inteligencia artificial',
    title: 'Creación de imágenes',
    description: 'Explora ideas, prompts y estilos visuales para crear imágenes con inteligencia artificial.',
    icon: ImageIcon,
    color: 'text-brand-red',
    background: 'bg-brand-red/10',
    available: false,
    cover: 'branding/ia-imagenes.webp',
  },
  {
    id: 'ia-videos',
    section: 'Creatividad digital e inteligencia artificial',
    title: 'Creación de videos',
    description: 'Lleva tus ideas a videos con herramientas como Google Vids y Flow.',
    icon: Video,
    color: 'text-brand-green',
    background: 'bg-brand-green/10',
    available: false,
    cover: 'branding/ia-videos.webp',
  },
  {
    id: 'ia-musica',
    section: 'Creatividad digital e inteligencia artificial',
    title: 'Creación de música',
    description: 'Aprende a desarrollar ideas de canciones y crear música con herramientas de IA como Suno.',
    icon: Music,
    color: 'text-brand-yellow',
    background: 'bg-brand-yellow/10',
    available: false,
    cover: 'branding/ia-musica.webp',
  },
];

export default function LearningHub({ profile, modules, stats, onOpenCourse, onLogout, onOpenAdmin }: LearningHubProps) {
  const globoflexiaAccess = hasCourseAccess(profile, 'globoflexia');
  const availableModules = modules.filter((module) => Boolean(module.videoUrl));

  const [filter, setFilter] = React.useState<'all' | 'mine'>('all');
  const visibleCourses = additionalCourses.filter(course => filter === 'all' || (course.available && hasCourseAccess(profile, course.id)));
  const resumable = [
    { id: 'globoflexia', label: 'Globoflexia', ids: availableModules.map(m => m.id) },
    ...additionalCourses.filter(c => c.available).map(c => ({id: c.id, label: c.title, ids: c.moduleIds || []})),
  ].find(c => hasCourseAccess(profile, c.id) && c.ids.some(id => stats.completedLessons.includes(id)) && c.ids.some(id => !stats.completedLessons.includes(id)));

  return (
    <div className="academy-hub academy-brand min-h-screen text-brand-dark">
      <header className="bg-brand-dark text-white border-b-4 border-brand-dark">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <img src={import.meta.env.BASE_URL + 'branding/logo.webp'} alt="Tan Barbudo" className="w-16 h-12 object-contain" />
            <div>
              <p className="font-display font-bold text-lg leading-none">Aprende con Tan</p>
              <p className="text-[10px] text-gray-400 mt-1">Creatividad, herramientas y diversión con propósito.</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="hidden sm:block text-right">
              <p className="text-xs font-bold">{profile.displayName}</p>
              <p className="text-[9px] uppercase tracking-wider text-brand-yellow">{profile.role === 'admin' ? 'Administrador' : 'Alumno'}</p>
            </div>
            <button onClick={onLogout} className="p-2 rounded-xl border border-white/20 hover:bg-white/10" title="Cerrar sesión" aria-label="Cerrar sesión">
              <LogOut className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8 md:py-12">
        <div className="academy-hero mb-8">
          <div className="academy-hero-copy"><div className="academy-kicker inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-yellow/10 border border-brand-yellow/40 text-xs font-bold uppercase tracking-widest">
            <Sparkles className="w-3.5 h-3.5 text-brand-yellow" /> Tu espacio para aprender
          </div>
          <h1 className="font-display text-3xl md:text-5xl font-black mt-4">¿Qué quieres aprender hoy?</h1>
          <p className="text-sm md:text-base text-gray-600 mt-3 leading-relaxed">
            Elige una ruta y avanza a tu ritmo. Tus progresos quedarán guardados para continuar cuando quieras.
          </p>
          <InstallApp />
          <a href={import.meta.env.BASE_URL + 'talleres/'} className="inline-block mt-3 py-2 text-sm underline text-amber-300">Ver catálogo público de talleres</a></div><img className="academy-mascot" src={import.meta.env.BASE_URL + 'branding/tan.webp'} alt="Payaso Tan Barbudo" onError={e => { e.currentTarget.hidden = true; }} />
        </div>

        {(profile.role === 'admin' || resumable) && <section className="mb-6" aria-label="Accesos rápidos">
          <h2 className="academy-section-title">Accesos rápidos</h2>
          <div className={`grid gap-3 ${profile.role === 'admin' && resumable ? 'sm:grid-cols-2' : 'grid-cols-1'}`}>
            {profile.role === 'admin' && <button type="button" onClick={onOpenAdmin} className="academy-quick-card academy-quick-admin">
              <span className="academy-quick-icon"><Settings className="w-6 h-6" aria-hidden="true" /></span>
              <span className="academy-quick-title">Administración</span>
              <span className="academy-quick-description">Gestiona alumnos y talleres.</span>
              <span className="academy-quick-action">Ingresar <ArrowRight className="w-5 h-5" aria-hidden="true" /></span>
            </button>}
            {resumable && <button type="button" onClick={() => onOpenCourse(resumable.id)} className="academy-quick-card academy-quick-learn">
              <span className="academy-quick-icon"><BookOpen className="w-6 h-6" aria-hidden="true" /></span>
              <span className="academy-quick-title">Continúa aprendiendo</span>
              <span className="academy-quick-description">Retoma tu taller de {resumable.label}.</span>
              <span className="academy-quick-action">Continuar <ArrowRight className="w-5 h-5" aria-hidden="true" /></span>
            </button>}
          </div>
        </section>}
        <section className="mb-8" aria-labelledby="free-tools-title">
          <h2 id="free-tools-title" className="academy-section-title">Herramientas gratuitas</h2>
          <article className="academy-course academy-unified-card">
            <div className="grid gap-4 sm:grid-cols-[minmax(0,280px)_1fr] items-center">
              <img className="block w-full rounded-xl aspect-video object-contain" src={import.meta.env.BASE_URL + 'branding/biblia-creativa.webp'} alt="Biblia Creativa IA" loading="lazy" width="1200" height="675" />
              <div className="flex flex-col justify-center">
                <div className="academy-card-copy">
                  <h3>Biblia Creativa IA</h3>
                  <span className="academy-course-status is-available">Acceso gratuito</span>
                  <p>60 herramientas de inteligencia artificial para preparar clases bíblicas, actividades y recursos de evangelismo creativo.</p>
                </div>
                <a href={import.meta.env.BASE_URL + 'biblia-creativa/'} className="academy-card-action">
                  <span>Explorar herramientas</span>
                  <ArrowRight className="w-5 h-5 shrink-0" aria-hidden="true" />
                </a>
              </div>
            </div>
          </article>
        </section>
        <h2 className="academy-section-title">Explora tus talleres</h2>
        <div className="academy-filters flex gap-2 mb-5" aria-label="Filtrar talleres">
          {([['all','Todos los talleres'],['mine','Mis talleres']] as const).map(([id,label]) =>
            <button key={id} type="button" aria-pressed={filter === id} onClick={() => setFilter(id)} className={`flex-1 px-4 py-3 rounded-full text-sm font-bold border ${filter === id ? 'bg-brand-yellow text-black' : 'bg-white'}`}>{label}</button>
          )}
        </div>
        {filter === 'mine' && !globoflexiaAccess && visibleCourses.length === 0 && <p className="py-8 text-gray-500">Aún no tienes talleres disponibles. Solicita acceso al administrador.</p>}
        <div className="academy-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {[
            { id: 'globoflexia', section: 'Artes y recursos creativos', title: 'Globoflexia', description: 'Técnicas, figuras, personajes, eventos y cuatro bonus especiales.', available: true, moduleIds: availableModules.map(m => m.id), plannedLessons: availableModules.length },
            ...additionalCourses,
          ].filter(course => filter === 'all' || (course.available && hasCourseAccess(profile, course.id))).map((course, index, courses) => {
            const accessible = course.available && hasCourseAccess(profile, course.id);
            const showSection = index === 0 || courses[index - 1].section !== course.section;
            const ids = course.moduleIds || [];
            const planned = course.plannedLessons || 0;
            const completed = ids.filter(id => stats.completedLessons.includes(id)).length;
            const percent = planned ? Math.round(completed / planned * 100) : 0;
            const finished = planned > 0 && completed === planned;
            const cover = 'cover' in course ? course.cover : undefined;
            return (
              <React.Fragment key={course.id}>
              {showSection && <h2 className="col-span-full academy-section-title mt-6">{course.section}</h2>}
              <article className="academy-course academy-unified-card">
                <img className="academy-cover" src={import.meta.env.BASE_URL + (cover || ('branding/' + course.id + '.webp'))} alt={course.title} loading="lazy" width="960" height="540" />
                <div className="academy-card-copy">
                  <h3>{course.title}</h3>
                  <span className={`academy-course-status ${accessible ? 'is-available' : ''}`}>
                    {accessible ? (finished ? 'Completado' : 'Disponible') : course.available ? 'Sin acceso' : 'En espera'}
                  </span>
                  <p>{course.description}</p>
                </div>
                <div className="academy-card-progress">
                  {accessible && planned > 0 ? <>
                    <div className="academy-card-progress-label"><span>{completed} de {planned} clases{ids.length < planned ? ' previstas' : ''}</span><span>{percent}%</span></div>
                    <div className="academy-card-track" role="progressbar" aria-label={'Progreso de ' + course.title} aria-valuemin={0} aria-valuemax={100} aria-valuenow={percent}><div style={{width: percent + '%'}} /></div>
                    <p>{ids.length < planned ? ids.length + ' clases publicadas. Próximamente más contenido.' : 'Avanza a tu ritmo.'}</p>
                  </> : <p>{course.available ? 'Solicita acceso al administrador.' : 'Este taller aún no está disponible.'}</p>}
                </div>
                <button type="button" className="academy-card-action" disabled={!accessible} onClick={() => onOpenCourse(course.id)}>
                  <span>{accessible ? (finished ? 'Revisar curso' : completed > 0 ? 'Continuar aprendiendo' : 'Comenzar curso') : course.available ? 'Sin acceso' : 'Próximamente'}</span>
                  {accessible && <ArrowRight className="w-5 h-5 shrink-0" aria-hidden="true" />}
                </button>
              </article>
              </React.Fragment>
            );
          })}
        </div>
      </main>
    </div>
  );
}

