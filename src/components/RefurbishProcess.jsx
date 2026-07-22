import React, { useEffect, useRef, useState } from 'react';

export default function RefurbishProcess() {
  const timelineRef = useRef(null);
  const stepRefs = useRef([]);
  const [progressHeight, setProgressHeight] = useState(0);
  const [activeSteps, setActiveSteps] = useState(new Set());

  const steps = [
    {
      number: '1',
      title: 'Disassembly & Frame Inspection',
      desc: 'We strip the bicycle down to the frame. Every weld, tube, and drop-out is thoroughly cleaned and inspected for cracks, alignment issues, or structural rust.'
    },
    {
      number: '2',
      title: 'Hub & Bearing Repacking',
      desc: 'Headsets, bottom brackets, and wheel hubs are opened. Old grease is removed, bearings are inspected (and replaced if worn), and repacked with high-grade waterproof grease.'
    },
    {
      number: '3',
      title: 'Precision Wheel Truing',
      desc: 'Wheels are placed in a professional truing stand. We tension and align the spokes to ensure the rim is perfectly straight (laterally and radially) for smooth rolling and balanced braking.'
    },
    {
      number: '4',
      title: 'New Cables & Housings',
      desc: 'Regardless of current condition, we replace the inner stainless-steel cables and outer compressionless housings for both shifting and braking to ensure precise, crisp control.'
    },
    {
      number: '5',
      title: 'Drivetrain Overhaul & Tune',
      desc: 'Chains, chainrings, and cassettes/freewheels are cleaned in a parts solvent tank. Worn components are replaced, derailleurs are aligned, and the shifting indexed.'
    },
    {
      number: '6',
      title: 'Safety Checkout & Test Ride',
      desc: 'Brake pads are aligned and adjusted, tires are inspected and inflated to spec, all bolts are torqued, and we perform a rigorous road test to ensure the bike rides like new.'
    }
  ];

  useEffect(() => {
    // Respect reduced motion settings
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setProgressHeight(100);
      setActiveSteps(new Set(steps.map((_, i) => i)));
      return;
    }

    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          if (!timelineRef.current) return;
          const rect = timelineRef.current.getBoundingClientRect();
          const viewportHeight = window.innerHeight;

          // Target focus point at 65% of viewport height
          const viewportTarget = viewportHeight * 0.65;
          const timelineTop = rect.top;
          const timelineHeight = rect.height;

          // Compute smooth progress percentage through timeline container
          let progress = (viewportTarget - timelineTop) / timelineHeight;
          progress = Math.max(0, Math.min(1, progress));
          setProgressHeight(progress * 100);

          // Activate individual step nodes as line reaches them
          const nextActive = new Set();
          stepRefs.current.forEach((el, idx) => {
            if (!el) return;
            const elRect = el.getBoundingClientRect();
            if (elRect.top <= viewportTarget) {
              nextActive.add(idx);
            }
          });
          setActiveSteps(nextActive);

          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });
    handleScroll(); // Initial position check

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, [steps.length]);

  return (
    <section className="section">
      <div className="container">
        <div style={{ textAlign: 'center', maxWidth: '750px', margin: '0 auto 3rem' }}>
          <h2 className="section-title center" style={{ display: 'inline-block', marginBottom: '1.5rem' }}>
            Our Refurbishment Process
          </h2>
          <p className="lead">
            We don't just wash used bikes and list them for sale. Every pre-owned bicycle that enters our workshop is restored using a meticulous, multi-point process.
          </p>
        </div>

        <div className="process-timeline" ref={timelineRef}>
          {/* Muted Track Line */}
          <div className="timeline-line-track" />

          {/* Scroll-Driven Mustard Progress Line */}
          <div
            className="timeline-line-progress"
            style={{ height: `${progressHeight}%` }}
          />

          {/* Timeline Steps */}
          {steps.map((step, idx) => {
            const isActive = activeSteps.has(idx);
            return (
              <div
                key={step.number}
                ref={(el) => (stepRefs.current[idx] = el)}
                className={`process-step ${isActive ? 'active' : ''}`}
              >
                {/* Numbered Node Circle */}
                <div className="process-step-node">
                  {step.number}
                </div>

                {/* Step Content Card */}
                <div className="process-step-content">
                  <span className="process-step-step-badge">Step {step.number}</span>
                  <h3 className="process-step-title">{step.title}</h3>
                  <p className="process-step-desc">{step.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
