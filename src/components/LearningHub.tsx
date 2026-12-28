import InstallApp from './InstallApp';
import React from 'react';
import { ArrowRight, CircleDot, Dices, Drama, HeartHandshake, Image as ImageIcon, LogOut, Music, Sparkles, Video } from 'lucide-react';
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
  const completedCount = stats.completedLessons.filter((id) => availableModules.some((module) => module.id === id)).length;
  const progress = availableModules.length ? Math.round((completedCount / availableModules.length) * 100) : 0;

  const [filter, setFilter] = React.useState<'all' | 'mine'>('all');
  const visibleCourses = additionalCourses.filter(course => filter === 'all' || (course.available && hasCourseAccess(profile, course.id)));
  const resumable = [
    { id: 'globoflexia', label: 'Globoflexia', ids: availableModules.map(m => m.id) },
    ...additionalCourses.filter(c => c.available).map(c => ({id: c.id, label: c.title, ids: c.moduleIds || []})),
  ].find(c => hasCourseAccess(profile, c.id) && c.ids.some(id => stats.completedLessons.includes(id)) && c.ids.some(id => !stats.completedLessons.includes(id)));

  return (
    <div className="academy-hub academy-brand min-h-screen text-brand-dark">
      <header className="bg-brand-dark text-white border-b-4 border-brand-dark">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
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

      <main className="max-w-6xl mx-auto px-4 py-8 md:py-12">
        <div className="academy-hero mb-8">
          <div className="academy-hero-copy"><div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-yellow/10 border border-brand-yellow/40 text-[10px] font-bold uppercase tracking-widest">
            <Sparkles className="w-3.5 h-3.5 text-brand-yellow" /> Tu espacio para aprender
          </div>
          <h1 className="font-display text-3xl md:text-5xl font-black mt-4">¿Qué quieres aprender hoy?</h1>
          <p className="text-sm md:text-base text-gray-600 mt-3 leading-relaxed">
            Elige una ruta y avanza a tu ritmo. Tus progresos quedarán guardados para continuar cuando quieras.
          </p>
          <InstallApp />
          <a href={import.meta.env.BASE_URL + 'talleres/'} className="inline-block mt-3 py-2 text-sm underline text-amber-300">Ver catálogo público de talleres</a></div><img className="academy-mascot" src={import.meta.env.BASE_URL + 'branding/tan.webp'} alt="Payaso Tan Barbudo" onError={e => { e.currentTarget.hidden = true; }} />
        </div>

        {profile.role === 'admin' && (
          <button onClick={onOpenAdmin} className="mb-5 w-full sm:w-auto px-5 py-3 rounded-xl border border-brand-yellow font-bold text-sm text-brand-yellow">Panel de administración</button>
        )}
        {resumable && <button onClick={() => onOpenCourse(resumable.id)} className="mb-6 w-full flex items-center justify-between gap-3 rounded-2xl bg-brand-yellow/10 border border-brand-yellow px-5 py-4 text-left">
          <span><span className="block text-xs text-brand-yellow font-bold">CONTINÚA APRENDIENDO</span><span className="block font-bold mt-1">{resumable.label}</span></span><ArrowRight className="w-5 h-5 shrink-0"/>
        </button>}
        <div className="flex flex-wrap gap-2 mb-5" aria-label="Filtrar talleres">
          {([['all','Todos los talleres'],['mine','Mis talleres']] as const).map(([id,label]) =>
            <button key={id} aria-pressed={filter === id} onClick={() => setFilter(id)} className={`px-4 py-3 rounded-xl text-sm font-bold border ${filter === id ? 'bg-brand-yellow text-black' : 'bg-white'}`}>{label}</button>
          )}
        </div>
        {filter === 'mine' && !globoflexiaAccess && visibleCourses.length === 0 && <p className="py-8 text-gray-500">Aún no tienes talleres disponibles. Solicita acceso al administrador.</p>}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {(filter === 'all' || globoflexiaAccess) && <h2 className="col-span-full font-display text-2xl font-black mt-2">Artes y recursos creativos</h2>}
          {(filter === 'all' || globoflexiaAccess) && <button disabled={!globoflexiaAccess} onClick={() => onOpenCourse('globoflexia')} className="academy-course academy-globoflexia text-left bg-brand-dark text-white border-4 border-brand-dark rounded-3xl p-5 group flex flex-col justify-between">
            <div>
              <img className="academy-cover" src={import.meta.env.BASE_URL + 'branding/globoflexia.webp'} alt="Curso online de globoflexia" loading="lazy" onError={e => { e.currentTarget.hidden = true; }} /><div className="w-16 h-16 rounded-2xl bg-brand-yellow flex items-center justify-center text-4xl border-2 border-white/30">🎈</div>
              <span className="inline-flex mt-5 px-3 py-1 bg-brand-green text-white rounded-full text-[9px] font-bold uppercase tracking-wider">{globoflexiaAccess ? 'Disponible' : 'Sin acceso'}</span>
              <h2 className="font-display text-3xl font-black mt-3">Globoflexia</h2>
              <p className="text-sm text-gray-300 mt-2 leading-relaxed">Técnicas, figuras, personajes, eventos y cuatro bonus especiales.</p>
            </div>
            <div className="mt-8">
              <div className="flex justify-between text-[10px] font-bold mb-2"><span>{completedCount} de {availableModules.length} clases</span><span>{progress}%</span></div>
              <div className="h-2.5 bg-white/10 rounded-full overflow-hidden"><div className="h-full bg-brand-green" style={{ width: `${progress}%` }} /></div>
              <div className="mt-5 flex items-center justify-between font-display font-bold text-sm uppercase text-brand-yellow">
                <span>{!globoflexiaAccess ? 'Solicita acceso al administrador' : completedCount > 0 ? 'Continuar aprendiendo' : 'Comenzar curso'}</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          </button>}

          {visibleCourses.map((course, index) => {
            const Icon = course.icon;
            const showSection = course.section !== 'Artes y recursos creativos' && (index === 0 || visibleCourses[index - 1]?.section !== course.section);
            const courseModuleIds = course.moduleIds || [];
            const courseCompletedCount = courseModuleIds.filter((id) => stats.completedLessons.includes(id)).length;
            const courseCompleted = Boolean(course.plannedLessons && courseCompletedCount === course.plannedLessons);
            const courseStarted = courseCompletedCount > 0;
            const accessible = course.available && hasCourseAccess(profile, course.id);
            const CourseWrapper = accessible ? 'button' : 'article';
            return (
              <React.Fragment key={course.id}>
              {showSection && <h2 className="col-span-full font-display text-2xl font-black mt-5">{course.section}</h2>}
              <CourseWrapper
                {...(accessible ? { onClick: () => onOpenCourse(course.id), type: 'button' as const } : {})}
                className={`academy-course w-full text-left bg-white border-3 border-brand-dark rounded-3xl p-5 ${accessible ? 'hover:-translate-y-0.5 transition-transform group' : 'opacity-100'}`}
              >
                <img className="academy-cover" src={import.meta.env.BASE_URL + (course.cover || ('branding/' + course.id + '.webp'))} alt={course.title} loading="lazy" onError={e => { e.currentTarget.hidden = true; }} />
                <div className="flex items-start gap-4">
                  <div className={`w-12 h-12 rounded-2xl ${course.background} flex items-center justify-center border border-brand-dark/10 flex-shrink-0`}>
                    <Icon className={`w-6 h-6 ${course.color}`} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h2 className="font-display text-lg font-black">{course.title}</h2>
                      <span className={`px-2.5 py-1 border rounded-full text-[8px] font-bold uppercase tracking-wider ${accessible ? 'bg-brand-green/10 border-brand-green/30 text-brand-green' : 'bg-gray-100 border-gray-300 text-gray-500'}`}>
                        {accessible ? (courseCompleted ? 'Completado' : 'Disponible') : course.available ? 'Sin acceso' : 'En espera'}
                      </span>
                    </div>
                    <p className="text-xs text-gray-500 mt-2 leading-relaxed">{course.description}</p>
                  </div>
                </div>
                {accessible && course.plannedLessons && (
                  <div className="mt-4">
                    <div className="flex justify-between text-[10px] font-bold mb-2"><span>{courseCompletedCount} de {course.plannedLessons} clases previstas</span><span>{Math.round(courseCompletedCount / course.plannedLessons * 100)}%</span></div>
                    <div className="h-2 bg-gray-100 rounded-full overflow-hidden"><div className="h-full bg-brand-green" style={{width: `${courseCompletedCount / course.plannedLessons * 100}%`}} /></div>
                    {courseModuleIds.length < course.plannedLessons && <p className="text-[10px] text-gray-500 mt-2">{courseModuleIds.length} clases publicadas. Próximamente más contenido.</p>}
                  </div>
                )}
                {accessible && (
                  <div className={`mt-4 flex items-center justify-between text-[10px] font-bold uppercase ${course.color}`}>
                    <span>{courseCompleted ? 'Curso completado' : courseStarted ? 'Continuar aprendiendo' : 'Comenzar curso'}</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </div>
              )}
              </CourseWrapper>
              </React.Fragment>
            );
          })}
        </div>
      </main>
    </div>
  );
}
