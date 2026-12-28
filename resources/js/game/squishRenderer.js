// 50 Bespoke Squishy Shapes + 11x11 Soft-Body Mesh Warper with 8 Varied Squish Styles!
import { SCENTS } from './catalog';

const thumbCache = new Map();

function drawGlossHighlight(ctx, x, y, rx, ry, rot = -0.35, alpha = 0.5) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    ctx.fillStyle = `rgba(255, 255, 255, ${alpha})`;
    ctx.beginPath();
    ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
}

function drawKawaiiFace(ctx, cx, cy, scale, squishIntensity = 0, mode = 'poke', cheekColor = '#FF7B9C') {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(scale, scale);

    ctx.fillStyle = cheekColor;
    ctx.globalAlpha = 0.48 + Math.min(1, squishIntensity) * 0.38;
    ctx.beginPath();
    ctx.ellipse(-28, 8, 9.5 + squishIntensity * 4.5, 5.8, 0, 0, Math.PI * 2);
    ctx.ellipse(28, 8, 9.5 + squishIntensity * 4.5, 5.8, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha = 1;

    ctx.strokeStyle = '#331E2E';
    ctx.fillStyle = '#331E2E';
    ctx.lineWidth = 3.8;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    if (mode === 'twist' && squishIntensity > 0.22) {
        // Dizzy "@ _ @" spiral eyes
        [-19, 19].forEach((ex) => {
            ctx.beginPath();
            ctx.arc(ex, -2, 6.5, 0, Math.PI * 1.65);
            ctx.stroke();
            ctx.beginPath();
            ctx.arc(ex, -2, 2.5, 0, Math.PI * 2);
            ctx.fill();
        });
        ctx.beginPath();
        ctx.moveTo(-10, 9);
        ctx.quadraticCurveTo(-5, 4, 0, 9);
        ctx.quadraticCurveTo(5, 14, 10, 9);
        ctx.stroke();
    } else if (mode === 'pinch' && squishIntensity > 0.2) {
        // Adorable happy curved "^ 3 ^" kissy/pinched face!
        [-19, 19].forEach((ex) => {
            ctx.beginPath();
            ctx.arc(ex, 0, 6.5, Math.PI * 1.1, Math.PI * 1.9);
            ctx.stroke();
        });
        ctx.beginPath();
        ctx.moveTo(-3, 5);
        ctx.quadraticCurveTo(4, 7, -1, 10);
        ctx.quadraticCurveTo(4, 13, -3, 15);
        ctx.stroke();
    } else if ((mode === 'stretch' || mode === 'roll') && squishIntensity > 0.24) {
        // Stretched/Rolled "> O <" face
        ctx.beginPath();
        ctx.moveTo(-25, -8);
        ctx.lineTo(-14, -2);
        ctx.lineTo(-25, 4);
        ctx.moveTo(25, -8);
        ctx.lineTo(14, -2);
        ctx.lineTo(25, 4);
        ctx.stroke();

        ctx.fillStyle = '#D9486F';
        ctx.beginPath();
        ctx.ellipse(0, 9, 5.5, 7.5, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
    } else if (mode === 'shake' && squishIntensity > 0.15) {
        // Excited starry bouncy "O v O" face!
        ctx.beginPath();
        ctx.arc(-19, -3, 7, 0, Math.PI * 2);
        ctx.arc(19, -3, 7, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#FFF59D';
        ctx.beginPath();
        ctx.arc(-19, -3, 2.8, 0, Math.PI * 2);
        ctx.arc(19, -3, 2.8, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#FF6B95';
        ctx.beginPath();
        ctx.arc(0, 7, 6.5, 0, Math.PI);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
    } else if (squishIntensity > 0.3) {
        // Classic scrunched "> w <"
        ctx.beginPath();
        ctx.moveTo(-25, -8);
        ctx.lineTo(-14, -2);
        ctx.lineTo(-25, 4);
        ctx.moveTo(25, -8);
        ctx.lineTo(14, -2);
        ctx.lineTo(25, 4);
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(-9, 7);
        ctx.quadraticCurveTo(-4.5, 13.5, 0, 8);
        ctx.quadraticCurveTo(4.5, 13.5, 9, 7);
        ctx.stroke();
    } else if (squishIntensity > 0.08) {
        // Slowly rising "o . o"
        ctx.beginPath();
        ctx.arc(-19, -3, 5.5, 0, Math.PI * 2);
        ctx.arc(19, -3, 5.5, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.arc(-20.5, -5, 2, 0, Math.PI * 2);
        ctx.arc(17.5, -5, 2, 0, Math.PI * 2);
        ctx.fill();

        ctx.beginPath();
        ctx.ellipse(0, 9, 4.2, 3.5 + squishIntensity * 3, 0, 0, Math.PI * 2);
        ctx.stroke();
    } else {
        // Normal sparkling happy face
        ctx.beginPath();
        ctx.arc(-19, -3, 6.2, 0, Math.PI * 2);
        ctx.arc(19, -3, 6.2, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.arc(-21, -5.5, 2.4, 0, Math.PI * 2);
        ctx.arc(17, -5.5, 2.4, 0, Math.PI * 2);
        ctx.arc(-17, -1, 1.1, 0, Math.PI * 2);
        ctx.arc(21, -1, 1.1, 0, Math.PI * 2);
        ctx.fill();

        ctx.beginPath();
        ctx.arc(0, 5, 7, 0.15 * Math.PI, 0.85 * Math.PI);
        ctx.stroke();
    }

    ctx.restore();
}

// Draws any of the 50 squishy shapes cleanly centered at (cx, cy)
export function drawBaseSquishyArtwork(ctx, squishy, { cx, cy, radius, squishIntensity = 0, mode = 'poke', drawShadow = true }) {
    const { primary, secondary, accent, cheek } = squishy.colors;
    const r = radius;
    const outline = '#472936';

    ctx.save();
    ctx.translate(cx, cy);

    if (drawShadow) {
        ctx.save();
        ctx.fillStyle = 'rgba(48, 28, 18, 0.2)';
        ctx.beginPath();
        ctx.ellipse(0, r * 0.82, r * 0.84, r * 0.2, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
    }

    ctx.lineWidth = Math.max(2.4, r * 0.048);
    ctx.strokeStyle = outline;
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';

    switch (squishy.shape) {
        case 'spiderman': {
            // Iconic Chibi Spider-Man Mask Squishy!
            const grad = ctx.createRadialGradient(-r * 0.25, -r * 0.25, r * 0.1, 0, 0, r);
            grad.addColorStop(0, '#FB7185');
            grad.addColorStop(0.55, primary);
            grad.addColorStop(1, '#9F1239');
            ctx.fillStyle = grad;
            ctx.beginPath();
            ctx.ellipse(0, r * 0.04, r * 0.86, r * 0.84, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();

            // Crisp Spider-Web radial lines & rings
            ctx.save();
            ctx.beginPath();
            ctx.ellipse(0, r * 0.04, r * 0.84, r * 0.82, 0, 0, Math.PI * 2);
            ctx.clip();
            ctx.strokeStyle = 'rgba(15, 23, 42, 0.42)';
            ctx.lineWidth = Math.max(1.5, r * 0.024);
            for (let i = 0; i < 10; i++) {
                const a = (i / 10) * Math.PI * 2;
                ctx.beginPath();
                ctx.moveTo(0, r * 0.02);
                ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
                ctx.stroke();
            }
            [0.32, 0.58, 0.8].forEach((ring) => {
                ctx.beginPath();
                ctx.arc(0, r * 0.02, r * ring, 0, Math.PI * 2);
                ctx.stroke();
            });
            ctx.restore();

            // Big Expressive White Spider-Man Lenses (squint dynamically when squished!)
            const squint = 1 - Math.min(0.55, squishIntensity * 0.6);
            [-1, 1].forEach((dir) => {
                ctx.save();
                ctx.translate(dir * r * 0.34, r * 0.06);
                ctx.rotate(dir * -0.28);
                ctx.scale(1, squint);
                ctx.fillStyle = secondary;
                ctx.beginPath();
                ctx.moveTo(-r * 0.28, 0);
                ctx.quadraticCurveTo(0, -r * 0.32, r * 0.28, -r * 0.06);
                ctx.quadraticCurveTo(0, r * 0.28, -r * 0.28, 0);
                ctx.closePath();
                ctx.fill();

                ctx.fillStyle = accent;
                ctx.beginPath();
                ctx.moveTo(-r * 0.2, 0);
                ctx.quadraticCurveTo(0, -r * 0.22, r * 0.2, -r * 0.04);
                ctx.quadraticCurveTo(0, r * 0.19, -r * 0.2, 0);
                ctx.closePath();
                ctx.fill();
                ctx.restore();
            });

            drawGlossHighlight(ctx, -r * 0.34, -r * 0.46, r * 0.2, r * 0.08, -0.4);
            break;
        }

        case 'ironman': {
            // Chibi Iron Man Crimson & Gold Arc Helmet Squishy!
            const grad = ctx.createLinearGradient(0, -r * 0.85, 0, r * 0.85);
            grad.addColorStop(0, '#EF4444');
            grad.addColorStop(1, '#991B1B');
            ctx.fillStyle = grad;
            ctx.beginPath();
            ctx.roundRect(-r * 0.82, -r * 0.82, r * 1.64, r * 1.66, r * 0.68);
            ctx.fill();
            ctx.stroke();

            // Metallic Gold Faceplate Mask
            const goldGrad = ctx.createLinearGradient(0, -r * 0.55, 0, r * 0.72);
            goldGrad.addColorStop(0, '#FEF08A');
            goldGrad.addColorStop(0.5, secondary);
            goldGrad.addColorStop(1, '#D97706');
            ctx.fillStyle = goldGrad;
            ctx.beginPath();
            ctx.moveTo(-r * 0.56, -r * 0.46);
            ctx.lineTo(-r * 0.24, -r * 0.46);
            ctx.lineTo(0, -r * 0.26);
            ctx.lineTo(r * 0.24, -r * 0.46);
            ctx.lineTo(r * 0.56, -r * 0.46);
            ctx.lineTo(r * 0.64, r * 0.36);
            ctx.lineTo(r * 0.34, r * 0.66);
            ctx.lineTo(-r * 0.34, r * 0.66);
            ctx.lineTo(-r * 0.64, r * 0.36);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();

            // Glowing Cyan Arc Eyes
            const eyeH = Math.max(0.05, 0.13 * (1 - squishIntensity * 0.45));
            ctx.fillStyle = accent;
            [-1, 1].forEach((dir) => {
                ctx.save();
                ctx.translate(dir * r * 0.32, r * 0.02);
                ctx.rotate(dir * 0.12);
                ctx.beginPath();
                ctx.roundRect(-r * 0.2, -r * eyeH * 0.5, r * 0.4, r * eyeH, r * 0.04);
                ctx.fill();
                ctx.stroke();
                ctx.restore();
            });

            // Mouthplate slit
            ctx.strokeStyle = outline;
            ctx.beginPath();
            ctx.moveTo(-r * 0.32, r * 0.42);
            ctx.lineTo(-r * 0.18, r * 0.36);
            ctx.lineTo(r * 0.18, r * 0.36);
            ctx.lineTo(r * 0.32, r * 0.42);
            ctx.stroke();

            drawGlossHighlight(ctx, -r * 0.36, -r * 0.58, r * 0.2, r * 0.07, -0.35);
            break;
        }

        case 'capshield': {
            // Plump Captain America Vibranium Shield Squishy!
            const rings = [
                [0.9, primary],
                [0.7, accent],
                [0.52, primary],
                [0.35, secondary],
            ];
            rings.forEach(([rad, col], idx) => {
                ctx.fillStyle = col;
                ctx.beginPath();
                ctx.arc(0, 0, r * rad, 0, Math.PI * 2);
                ctx.fill();
                if (idx === 0 || idx === 3) ctx.stroke();
            });

            // Crisp 5-Point White Star in Center
            ctx.fillStyle = '#FFFFFF';
            ctx.beginPath();
            for (let i = 0; i < 10; i++) {
                const rad = i % 2 === 0 ? r * 0.31 : r * 0.13;
                const ang = (i * Math.PI) / 5 - Math.PI / 2;
                const px = Math.cos(ang) * rad;
                const py = Math.sin(ang) * rad;
                if (i === 0) ctx.moveTo(px, py);
                else ctx.lineTo(px, py);
            }
            ctx.closePath();
            ctx.fill();

            drawGlossHighlight(ctx, -r * 0.38, -r * 0.42, r * 0.24, r * 0.09, -0.45, 0.55);
            break;
        }

        case 'hulk': {
            // Chubby Hulk Gamma Puff!
            const grad = ctx.createRadialGradient(-r * 0.25, -r * 0.25, r * 0.1, 0, 0, r);
            grad.addColorStop(0, '#86EFAC');
            grad.addColorStop(0.65, primary);
            grad.addColorStop(1, '#15803D');
            ctx.fillStyle = grad;
            ctx.beginPath();
            ctx.roundRect(-r * 0.86, -r * 0.72, r * 1.72, r * 1.54, r * 0.55);
            ctx.fill();
            ctx.stroke();

            // Spiky dark hair fringe
            ctx.fillStyle = secondary;
            ctx.beginPath();
            ctx.moveTo(-r * 0.84, -r * 0.32);
            ctx.quadraticCurveTo(-r * 0.82, -r * 0.82, 0, -r * 0.82);
            ctx.quadraticCurveTo(r * 0.82, -r * 0.82, r * 0.84, -r * 0.32);
            ctx.lineTo(r * 0.55, -r * 0.46);
            ctx.lineTo(r * 0.28, -r * 0.28);
            ctx.lineTo(0, -r * 0.48);
            ctx.lineTo(-r * 0.28, -r * 0.28);
            ctx.lineTo(-r * 0.55, -r * 0.46);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();

            // Purple pants band trim at bottom
            ctx.fillStyle = accent;
            ctx.beginPath();
            ctx.roundRect(-r * 0.76, r * 0.52, r * 1.52, r * 0.28, r * 0.14);
            ctx.fill();
            ctx.stroke();

            drawKawaiiFace(ctx, 0, r * 0.14, r / 96, squishIntensity, mode, cheek);
            // Fierce-cute angled eyebrows
            ctx.strokeStyle = secondary;
            ctx.lineWidth = Math.max(3.2, r * 0.055);
            ctx.beginPath();
            ctx.moveTo(-r * 0.38, -r * 0.12);
            ctx.lineTo(-r * 0.12, -r * 0.02);
            ctx.moveTo(r * 0.38, -r * 0.12);
            ctx.lineTo(r * 0.12, -r * 0.02);
            ctx.stroke();
            break;
        }

        case 'thor': {
            // Plush Mjolnir Hammer Squishy!
            // Leather handle
            ctx.fillStyle = secondary;
            ctx.beginPath();
            ctx.roundRect(-r * 0.16, r * 0.1, r * 0.32, r * 0.78, r * 0.1);
            ctx.fill();
            ctx.stroke();

            // Plump Silver Hammer Head
            const grad = ctx.createLinearGradient(-r * 0.85, -r * 0.65, r * 0.85, r * 0.25);
            grad.addColorStop(0, '#E2E8F0');
            grad.addColorStop(0.55, primary);
            grad.addColorStop(1, '#475569');
            ctx.fillStyle = grad;
            ctx.beginPath();
            ctx.roundRect(-r * 0.86, -r * 0.64, r * 1.72, r * 0.92, r * 0.24);
            ctx.fill();
            ctx.stroke();

            // Electric Blue Lightning Bolt Emblem
            ctx.fillStyle = accent;
            ctx.beginPath();
            ctx.moveTo(r * 0.08, -r * 0.5);
            ctx.lineTo(-r * 0.18, -r * 0.16);
            ctx.lineTo(r * 0.02, -r * 0.16);
            ctx.lineTo(-r * 0.08, r * 0.14);
            ctx.lineTo(r * 0.2, -r * 0.22);
            ctx.lineTo(0, -r * 0.22);
            ctx.closePath();
            ctx.fill();

            drawGlossHighlight(ctx, -r * 0.46, -r * 0.46, r * 0.24, r * 0.07, -0.15, 0.65);
            break;
        }

        case 'panther': {
            // Black Panther Wakanda Mask Squishy!
            // Pointed Panther Ears
            ctx.fillStyle = primary;
            [[-1, -0.68], [1, 0.68]].forEach(([dir]) => {
                ctx.beginPath();
                ctx.moveTo(dir * r * 0.72, -r * 0.24);
                ctx.lineTo(dir * r * 0.68, -r * 0.88);
                ctx.lineTo(dir * r * 0.24, -r * 0.62);
                ctx.closePath();
                ctx.fill();
                ctx.stroke();
            });

            // Sleek Dark Mask Head
            const grad = ctx.createRadialGradient(-r * 0.25, -r * 0.25, r * 0.1, 0, 0, r);
            grad.addColorStop(0, '#334155');
            grad.addColorStop(1, '#0F172A');
            ctx.fillStyle = grad;
            ctx.beginPath();
            ctx.ellipse(0, r * 0.08, r * 0.86, r * 0.78, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();

            // Silver Vibranium Necklace Triangles & Kinetic Purple Trim
            ctx.strokeStyle = accent;
            ctx.lineWidth = Math.max(2.2, r * 0.035);
            ctx.beginPath();
            ctx.arc(0, r * 0.08, r * 0.72, Math.PI * 0.2, Math.PI * 0.8);
            ctx.stroke();

            ctx.fillStyle = secondary;
            [-0.36, -0.18, 0, 0.18, 0.36].forEach((tx) => {
                ctx.beginPath();
                ctx.moveTo((tx - 0.07) * r, r * 0.56);
                ctx.lineTo(tx * r, r * 0.72);
                ctx.lineTo((tx + 0.07) * r, r * 0.56);
                ctx.closePath();
                ctx.fill();
            });

            // Sharp White Panther Eyes
            ctx.fillStyle = '#FFFFFF';
            [-1, 1].forEach((dir) => {
                ctx.save();
                ctx.translate(dir * r * 0.32, r * 0.04);
                ctx.rotate(dir * 0.22);
                ctx.beginPath();
                ctx.ellipse(0, 0, r * 0.19, r * 0.09 * (1 - squishIntensity * 0.4), 0, 0, Math.PI * 2);
                ctx.fill();
                ctx.restore();
            });
            drawGlossHighlight(ctx, -r * 0.32, -r * 0.38, r * 0.2, r * 0.07, -0.35, 0.35);
            break;
        }

        case 'gauntlet': {
            // Golden Plush Avengers Infinity Glove with 6 Infinity Stones!
            const grad = ctx.createLinearGradient(0, -r * 0.85, 0, r * 0.85);
            grad.addColorStop(0, '#FDE047');
            grad.addColorStop(0.55, primary);
            grad.addColorStop(1, secondary);

            // 4 Knuckle Fingers + Thumb
            ctx.fillStyle = grad;
            [[-0.52, -0.46], [-0.18, -0.62], [0.18, -0.62], [0.52, -0.46]].forEach(([fx, fy]) => {
                ctx.beginPath();
                ctx.arc(fx * r, fy * r, r * 0.23, 0, Math.PI * 2);
                ctx.fill();
                ctx.stroke();
            });

            // Main Golden Gauntlet Palm/Cuff
            ctx.fillStyle = grad;
            ctx.beginPath();
            ctx.roundRect(-r * 0.78, -r * 0.42, r * 1.56, r * 1.24, r * 0.38);
            ctx.fill();
            ctx.stroke();

            // 6 Glowing Infinity Stones!
            const stones = [
                [-0.5, -0.26, '#A855F7', 0.1], // Power (Purple)
                [-0.18, -0.34, '#3B82F6', 0.1], // Space (Blue)
                [0.18, -0.34, '#EF4444', 0.1], // Reality (Red)
                [0.5, -0.26, '#F97316', 0.1], // Soul (Orange)
                [0.64, 0.08, '#22C55E', 0.1], // Time (Green thumb)
                [0, 0.16, '#FDE047', 0.18], // Mind (Big Center Yellow Gem!)
            ];
            stones.forEach(([sx, sy, col, sr]) => {
                ctx.fillStyle = col;
                ctx.beginPath();
                ctx.arc(sx * r, sy * r, sr * r, 0, Math.PI * 2);
                ctx.fill();
                ctx.stroke();
            });
            drawGlossHighlight(ctx, -r * 0.34, 0.05 * r, r * 0.18, r * 0.08, -0.35, 0.55);
            break;
        }

        case 'bun': {
            const grad = ctx.createRadialGradient(-r * 0.25, -r * 0.3, r * 0.1, 0, 0, r * 1.1);
            grad.addColorStop(0, '#FFF1D6');
            grad.addColorStop(0.65, primary);
            grad.addColorStop(1, secondary);
            ctx.fillStyle = grad;
            ctx.beginPath();
            ctx.ellipse(0, r * 0.08, r * 0.94, r * 0.75, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();

            ctx.fillStyle = secondary;
            ctx.beginPath();
            ctx.moveTo(-r * 0.85, -r * 0.05);
            ctx.bezierCurveTo(-r * 0.86, -r * 0.76, r * 0.86, -r * 0.76, r * 0.85, -r * 0.05);
            ctx.quadraticCurveTo(r * 0.56, r * 0.14, r * 0.32, -r * 0.06);
            ctx.quadraticCurveTo(0, r * 0.18, -r * 0.32, -r * 0.06);
            ctx.quadraticCurveTo(-r * 0.58, r * 0.12, -r * 0.85, -r * 0.05);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();

            ctx.fillStyle = accent;
            [[-0.36, -0.42], [0.02, -0.5], [0.38, -0.38], [-0.15, -0.26], [0.22, -0.24]].forEach(([sx, sy]) => {
                ctx.beginPath();
                ctx.ellipse(sx * r, sy * r, r * 0.045, r * 0.024, 0.4, 0, Math.PI * 2);
                ctx.fill();
            });
            drawGlossHighlight(ctx, -r * 0.34, -r * 0.42, r * 0.22, r * 0.09, -0.35);
            drawKawaiiFace(ctx, 0, r * 0.26, r / 96, squishIntensity, mode, cheek);
            break;
        }

        case 'kuecubit': {
            // Fluffy oval Kue Cubit Lumer with melted chocolate & sprinkles!
            ctx.fillStyle = primary;
            ctx.beginPath();
            ctx.ellipse(0, r * 0.15, r * 0.92, r * 0.64, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();

            // Melted half-baked chocolate puddle
            ctx.fillStyle = secondary;
            ctx.beginPath();
            ctx.ellipse(0, -r * 0.16, r * 0.72, r * 0.36, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();

            // Colorful meses sprinkles
            ['#FF6B95', '#51CF66', '#FFD43B', '#74C0FC'].forEach((col, i) => {
                ctx.fillStyle = col;
                const ang = i * 1.4;
                ctx.beginPath();
                ctx.roundRect(Math.cos(ang) * r * 0.32 - r * 0.08, Math.sin(ang) * r * 0.12 - r * 0.2, r * 0.16, r * 0.055, r * 0.03);
                ctx.fill();
            });
            drawGlossHighlight(ctx, -r * 0.3, -r * 0.24, r * 0.18, r * 0.07, -0.25);
            drawKawaiiFace(ctx, 0, r * 0.32, r / 102, squishIntensity, mode, cheek);
            break;
        }

        case 'dadargulung': {
            // Rolled green pandan crepe cylinder!
            const grad = ctx.createLinearGradient(0, -r * 0.55, 0, r * 0.55);
            grad.addColorStop(0, '#A3F0B5');
            grad.addColorStop(0.55, primary);
            grad.addColorStop(1, secondary);
            ctx.fillStyle = grad;
            ctx.beginPath();
            ctx.roundRect(-r * 0.9, -r * 0.5, r * 1.8, r * 1.04, r * 0.45);
            ctx.fill();
            ctx.stroke();

            // Sweet brown coconut spiral at right roll end
            ctx.fillStyle = '#DDFCE5';
            ctx.beginPath();
            ctx.ellipse(r * 0.58, r * 0.02, r * 0.24, r * 0.42, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();
            ctx.fillStyle = accent;
            ctx.beginPath();
            ctx.ellipse(r * 0.58, r * 0.02, r * 0.12, r * 0.24, 0, 0, Math.PI * 2);
            ctx.fill();

            // Subtle pandan pores
            ctx.fillStyle = secondary;
            [[-0.56, -0.26], [-0.42, -0.34], [-0.62, 0.22], [0.1, -0.34]].forEach(([px, py]) => {
                ctx.beginPath();
                ctx.arc(px * r, py * r, r * 0.03, 0, Math.PI * 2);
                ctx.fill();
            });
            drawGlossHighlight(ctx, -r * 0.35, -r * 0.32, r * 0.26, r * 0.07, -0.05);
            drawKawaiiFace(ctx, -r * 0.18, r * 0.08, r / 102, squishIntensity, mode, cheek);
            break;
        }

        case 'orange': {
            // Plump Mandarin Orange
            const grad = ctx.createRadialGradient(-r * 0.25, -r * 0.25, r * 0.1, 0, 0, r * 0.95);
            grad.addColorStop(0, '#FFC078');
            grad.addColorStop(0.65, primary);
            grad.addColorStop(1, secondary);
            ctx.fillStyle = grad;
            ctx.beginPath();
            ctx.ellipse(0, r * 0.08, r * 0.88, r * 0.78, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();

            // Stem & green leaf
            ctx.fillStyle = accent;
            ctx.beginPath();
            ctx.ellipse(r * 0.24, -r * 0.72, r * 0.26, r * 0.12, -0.35, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();

            drawGlossHighlight(ctx, -r * 0.34, -r * 0.32, r * 0.2, r * 0.09, -0.45);
            drawKawaiiFace(ctx, 0, r * 0.14, r / 95, squishIntensity, mode, cheek);
            break;
        }

        case 'kopocup': {
            // Iced Kopi Susu Gula Aren Cup
            ctx.fillStyle = '#5C3A21';
            ctx.beginPath();
            ctx.roundRect(r * 0.14, -r * 0.95, r * 0.15, r * 0.38, r * 0.04);
            ctx.fill();
            ctx.stroke();

            // Cup with layered coffee & milk
            const grad = ctx.createLinearGradient(0, -r * 0.5, 0, r * 0.8);
            grad.addColorStop(0, accent);
            grad.addColorStop(0.35, primary);
            grad.addColorStop(1, secondary);
            ctx.fillStyle = grad;
            ctx.beginPath();
            ctx.moveTo(-r * 0.62, -r * 0.5);
            ctx.lineTo(r * 0.62, -r * 0.5);
            ctx.lineTo(r * 0.48, r * 0.8);
            ctx.quadraticCurveTo(0, r * 0.88, -r * 0.48, r * 0.8);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();

            // Flat cafe lid
            ctx.fillStyle = accent;
            ctx.beginPath();
            ctx.roundRect(-r * 0.68, -r * 0.62, r * 1.36, r * 0.16, r * 0.07);
            ctx.fill();
            ctx.stroke();

            drawGlossHighlight(ctx, -r * 0.36, -r * 0.05, r * 0.07, r * 0.32, 0.05);
            drawKawaiiFace(ctx, 0, r * 0.08, r / 108, squishIntensity, mode, cheek);
            break;
        }

        case 'orangecat': {
            // Iconic Indonesian "Kucing Oren" Tabby!
            ctx.fillStyle = primary;
            [[-1, -0.72], [1, 0.72]].forEach(([dir]) => {
                ctx.beginPath();
                ctx.moveTo(dir * r * 0.74, -r * 0.22);
                ctx.quadraticCurveTo(dir * r * 0.82, -r * 0.94, dir * r * 0.24, -r * 0.64);
                ctx.closePath();
                ctx.fill();
                ctx.stroke();
            });

            const grad = ctx.createRadialGradient(-r * 0.2, -r * 0.2, r * 0.1, 0, 0, r);
            grad.addColorStop(0, '#FFD8A8');
            grad.addColorStop(0.75, primary);
            grad.addColorStop(1, '#F76707');
            ctx.fillStyle = grad;
            ctx.beginPath();
            ctx.ellipse(0, r * 0.08, r * 0.92, r * 0.76, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();

            // White muzzle belly patch
            ctx.fillStyle = accent;
            ctx.beginPath();
            ctx.ellipse(0, r * 0.25, r * 0.44, r * 0.32, 0, 0, Math.PI * 2);
            ctx.fill();

            // Bold orange tabby stripes on forehead & cheeks!
            ctx.fillStyle = secondary;
            [-0.16, 0, 0.16].forEach((fx) => {
                ctx.beginPath();
                ctx.roundRect(fx * r - r * 0.04, -r * 0.66, r * 0.08, r * 0.24, r * 0.04);
                ctx.fill();
            });
            [-1, 1].forEach((dir) => {
                ctx.beginPath();
                ctx.roundRect(dir * r * 0.64 - r * 0.12, r * 0.04, r * 0.24, r * 0.07, r * 0.03);
                ctx.roundRect(dir * r * 0.62 - r * 0.12, r * 0.18, r * 0.24, r * 0.07, r * 0.03);
                ctx.fill();
            });

            drawGlossHighlight(ctx, -r * 0.36, -r * 0.32, r * 0.2, r * 0.08, -0.35);
            drawKawaiiFace(ctx, 0, r * 0.14, r / 92, squishIntensity, mode, cheek);
            break;
        }

        case 'pukis': {
            // Half-moon Boat Kue Pukis Keju!
            ctx.fillStyle = secondary;
            ctx.beginPath();
            ctx.arc(0, -r * 0.06, r * 0.88, 0, Math.PI);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();

            ctx.fillStyle = primary;
            ctx.beginPath();
            ctx.ellipse(0, -r * 0.06, r * 0.88, r * 0.34, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();

            // Shredded cheese mound on top
            ctx.strokeStyle = accent;
            ctx.lineWidth = Math.max(3, r * 0.048);
            [-0.45, -0.2, 0.05, 0.3, 0.5].forEach((cxp, idx) => {
                ctx.beginPath();
                ctx.moveTo(cxp * r - r * 0.12, -r * 0.14 + (idx % 2) * r * 0.06);
                ctx.lineTo(cxp * r + r * 0.12, -r * 0.05);
                ctx.stroke();
            });
            ctx.strokeStyle = outline;
            ctx.lineWidth = Math.max(2.4, r * 0.048);

            drawKawaiiFace(ctx, 0, r * 0.38, r / 108, squishIntensity, mode, cheek);
            break;
        }

        case 'eskepal': {
            // Cup base
            ctx.fillStyle = '#FF8787';
            ctx.beginPath();
            ctx.moveTo(-r * 0.76, r * 0.22);
            ctx.lineTo(r * 0.76, r * 0.22);
            ctx.lineTo(r * 0.56, r * 0.82);
            ctx.LineTo?.(-r * 0.56, r * 0.82);
            ctx.lineTo(-r * 0.56, r * 0.82);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();

            // Big dome of shaved ice
            ctx.fillStyle = primary;
            ctx.beginPath();
            ctx.arc(0, r * 0.16, r * 0.78, Math.PI, 0);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();

            // Thick Milo chocolate lava sauce dripping over dome!
            ctx.fillStyle = secondary;
            ctx.beginPath();
            ctx.arc(0, r * 0.12, r * 0.78, Math.PI * 1.05, Math.PI * 1.95);
            ctx.quadraticCurveTo(r * 0.48, r * 0.28, r * 0.24, r * 0.02);
            ctx.quadraticCurveTo(0, r * 0.32, -r * 0.26, r * 0.04);
            ctx.quadraticCurveTo(-r * 0.52, r * 0.26, -r * 0.77, r * 0.02);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();

            // Crushed peanut bits on top
            ctx.fillStyle = accent;
            [[-0.3, -0.36], [0, -0.46], [0.28, -0.34], [-0.12, -0.25], [0.16, -0.22]].forEach(([px, py]) => {
                ctx.beginPath();
                ctx.arc(px * r, py * r, r * 0.045, 0, Math.PI * 2);
                ctx.fill();
            });
            drawKawaiiFace(ctx, 0, r * 0.48, r / 116, squishIntensity, mode, cheek);
            break;
        }

        case 'toast': {
            // Thick Roti Bakar Toast Slice!
            ctx.fillStyle = secondary;
            ctx.beginPath();
            ctx.moveTo(-r * 0.74, -r * 0.25);
            ctx.bezierCurveTo(-r * 0.88, -r * 0.86, -r * 0.1, -r * 0.88, 0, -r * 0.66);
            ctx.bezierCurveTo(r * 0.1, -r * 0.88, r * 0.88, -r * 0.86, r * 0.74, -r * 0.25);
            ctx.lineTo(r * 0.72, r * 0.76);
            ctx.roundRect?.(-r * 0.72, -r * 0.25, r * 1.44, r * 1.02, r * 0.16);
            ctx.fill();
            ctx.stroke();

            // Soft inner bread crumb
            ctx.fillStyle = primary;
            ctx.beginPath();
            ctx.roundRect(-r * 0.6, -r * 0.48, r * 1.2, r * 1.12, r * 0.16);
            ctx.fill();

            // Chocolate spread pat
            ctx.fillStyle = accent;
            ctx.beginPath();
            ctx.roundRect(-r * 0.38, -r * 0.36, r * 0.76, r * 0.4, r * 0.14);
            ctx.fill();
            ctx.stroke();

            drawGlossHighlight(ctx, -r * 0.18, -r * 0.22, r * 0.16, r * 0.06, -0.2);
            drawKawaiiFace(ctx, 0, r * 0.32, r / 104, squishIntensity, mode, cheek);
            break;
        }

        case 'mangosteen': {
            // Queen of Fruits Manggis!
            ctx.fillStyle = accent;
            [[-0.24, -0.74], [0.24, -0.74], [0, -0.82]].forEach(([lx, ly]) => {
                ctx.beginPath();
                ctx.arc(lx * r, ly * r, r * 0.17, 0, Math.PI * 2);
                ctx.fill();
                ctx.stroke();
            });

            // Deep purple rind
            ctx.fillStyle = primary;
            ctx.beginPath();
            ctx.arc(0, r * 0.06, r * 0.85, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();

            // Snowy white fluffy fruit segments inside lower half!
            ctx.fillStyle = secondary;
            ctx.beginPath();
            ctx.ellipse(0, r * 0.22, r * 0.64, r * 0.46, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();

            drawGlossHighlight(ctx, -r * 0.36, -r * 0.38, r * 0.18, r * 0.07, -0.4);
            drawKawaiiFace(ctx, 0, r * 0.22, r / 105, squishIntensity, mode, cheek);
            break;
        }

        case 'taropudding': {
            // Wobbly Lilac Taro Layered Pudding
            const grad = ctx.createLinearGradient(0, -r * 0.65, 0, r * 0.75);
            grad.addColorStop(0, '#E5D4FF');
            grad.addColorStop(0.5, primary);
            grad.addColorStop(1, secondary);
            ctx.fillStyle = grad;

            ctx.beginPath();
            ctx.moveTo(-r * 0.56, -r * 0.52);
            ctx.quadraticCurveTo(0, -r * 0.7, r * 0.56, -r * 0.52);
            ctx.lineTo(r * 0.86, r * 0.58);
            ctx.quadraticCurveTo(0, r * 0.84, -r * 0.86, r * 0.58);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();

            // Whipped cream rosette on top
            ctx.fillStyle = accent;
            ctx.beginPath();
            ctx.ellipse(0, -r * 0.6, r * 0.34, r * 0.18, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();

            drawGlossHighlight(ctx, -r * 0.28, -r * 0.24, r * 0.18, r * 0.08, -0.35);
            drawKawaiiFace(ctx, 0, r * 0.18, r / 96, squishIntensity, mode, cheek);
            break;
        }

        case 'capybara': {
            // CHILL MASBRO CAPYBARA WITH AN ORANGE ON ITS HEAD!!
            // Small rounded ears
            ctx.fillStyle = secondary;
            [[-0.58, -0.38], [0.58, -0.38]].forEach(([ex, ey]) => {
                ctx.beginPath();
                ctx.ellipse(ex * r, ey * r, r * 0.16, r * 0.13, 0, 0, Math.PI * 2);
                ctx.fill();
                ctx.stroke();
            });

            // Plump loaf body
            const grad = ctx.createRadialGradient(-r * 0.2, -r * 0.1, r * 0.1, 0, 0, r);
            grad.addColorStop(0, '#C98F63');
            grad.addColorStop(1, primary);
            ctx.fillStyle = grad;
            ctx.beginPath();
            ctx.roundRect(-r * 0.84, -r * 0.44, r * 1.68, r * 1.24, r * 0.56);
            ctx.fill();
            ctx.stroke();

            // Darker brown snout patch
            ctx.fillStyle = secondary;
            ctx.beginPath();
            ctx.roundRect(-r * 0.28, -r * 0.06, r * 0.56, r * 0.44, r * 0.22);
            ctx.fill();

            // Tiny cute orange balanced on head!
            ctx.fillStyle = accent;
            ctx.beginPath();
            ctx.arc(0, -r * 0.64, r * 0.22, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();
            ctx.fillStyle = '#51CF66';
            ctx.beginPath();
            ctx.ellipse(r * 0.1, -r * 0.86, r * 0.12, r * 0.05, -0.3, 0, Math.PI * 2);
            ctx.fill();

            // Chill Masbro Face (relaxed half-closed chill eyes when idle, squished when pressed!)
            if (squishIntensity < 0.15) {
                ctx.strokeStyle = '#2B1A12';
                ctx.lineWidth = Math.max(2.6, r * 0.04);
                ctx.beginPath();
                ctx.moveTo(-r * 0.54, -r * 0.06);
                ctx.lineTo(-r * 0.36, -r * 0.06);
                ctx.moveTo(r * 0.36, -r * 0.06);
                ctx.lineTo(r * 0.54, -r * 0.06);
                // Nostril + Y snout line
                ctx.moveTo(0, r * 0.08);
                ctx.lineTo(0, r * 0.24);
                ctx.moveTo(-r * 0.12, r * 0.26);
                ctx.quadraticCurveTo(0, r * 0.2, r * 0.12, r * 0.26);
                ctx.stroke();
            } else {
                drawKawaiiFace(ctx, 0, r * 0.06, r / 96, squishIntensity, mode, cheek);
            }
            break;
        }

        case 'durian': {
            // Spiky green durian husk cradle at bottom/back
            ctx.fillStyle = secondary;
            ctx.beginPath();
            const spikes = 14;
            for (let i = 0; i < spikes * 2; i++) {
                const rad = i % 2 === 0 ? r * 0.96 : r * 0.78;
                const ang = (i * Math.PI) / spikes;
                const px = Math.cos(ang) * rad;
                const py = Math.sin(ang) * rad * 0.9;
                if (i === 0) ctx.moveTo(px, py);
                else ctx.lineTo(px, py);
            }
            ctx.closePath();
            ctx.fill();
            ctx.stroke();

            // Plump creamy golden Montong Durian flesh pillows!
            const grad = ctx.createRadialGradient(-r * 0.15, -r * 0.15, r * 0.1, 0, 0, r * 0.75);
            grad.addColorStop(0, accent);
            grad.addColorStop(1, primary);
            ctx.fillStyle = grad;
            ctx.beginPath();
            ctx.ellipse(-r * 0.26, r * 0.04, r * 0.38, r * 0.52, -0.15, 0, Math.PI * 2);
            ctx.ellipse(r * 0.26, r * 0.04, r * 0.38, r * 0.52, 0.15, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();

            drawGlossHighlight(ctx, -r * 0.28, -r * 0.24, r * 0.14, r * 0.07, -0.35);
            drawKawaiiFace(ctx, 0, r * 0.1, r / 104, squishIntensity, mode, cheek);
            break;
        }

        case 'bakso': {
            // Plump grey meatballs peaking above bowl!
            ctx.fillStyle = secondary;
            [[-0.36, -0.22, 0.34], [0.36, -0.22, 0.34], [0, -0.38, 0.38]].forEach(([bx, by, br]) => {
                ctx.beginPath();
                ctx.arc(bx * r, by * r, br * r, 0, Math.PI * 2);
                ctx.fill();
                ctx.stroke();
            });

            // Classic White Rooster Bowl (Mangkok Ayam Jago)!
            ctx.fillStyle = primary;
            ctx.beginPath();
            ctx.arc(0, -r * 0.04, r * 0.86, 0, Math.PI);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();

            // Red rooster emblem dot & green tail stroke on bowl
            ctx.fillStyle = accent;
            ctx.beginPath();
            ctx.arc(-r * 0.42, r * 0.34, r * 0.11, 0, Math.PI * 2);
            ctx.fill();
            ctx.strokeStyle = '#2B8A3E';
            ctx.lineWidth = Math.max(2.5, r * 0.04);
            ctx.beginPath();
            ctx.arc(-r * 0.3, r * 0.36, r * 0.12, Math.PI * 1.1, Math.PI * 1.9);
            ctx.stroke();
            ctx.strokeStyle = outline;

            drawKawaiiFace(ctx, 0.08 * r, r * 0.36, r / 112, squishIntensity, mode, cheek);
            break;
        }

        case 'axolotl': {
            // 3 cute pink gill stalks on left & right!
            ctx.fillStyle = secondary;
            [-1, 1].forEach((dir) => {
                [-0.35, -0.05, 0.24].forEach((gy) => {
                    ctx.beginPath();
                    ctx.ellipse(dir * r * 0.82, gy * r, r * 0.22, r * 0.09, dir * gy * 0.8, 0, Math.PI * 2);
                    ctx.fill();
                    ctx.stroke();
                });
            });

            // Plump pastel pink Axolotl head
            const grad = ctx.createRadialGradient(-r * 0.2, -r * 0.2, r * 0.1, 0, 0, r * 0.85);
            grad.addColorStop(0, accent);
            grad.addColorStop(1, primary);
            ctx.fillStyle = grad;
            ctx.beginPath();
            ctx.ellipse(0, r * 0.06, r * 0.78, r * 0.68, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();

            drawGlossHighlight(ctx, -r * 0.3, -r * 0.32, r * 0.2, r * 0.08, -0.35);
            drawKawaiiFace(ctx, 0, r * 0.12, r / 96, squishIntensity, mode, cheek);
            break;
        }

        case 'whale': {
            // Cute water spout on top!
            ctx.strokeStyle = '#74C0FC';
            ctx.lineWidth = Math.max(3, r * 0.05);
            [-1, 1].forEach((dir) => {
                ctx.beginPath();
                ctx.moveTo(0, -r * 0.62);
                ctx.quadraticCurveTo(dir * r * 0.18, -r * 0.94, dir * r * 0.34, -r * 0.76);
                ctx.stroke();
            });
            ctx.strokeStyle = outline;
            ctx.lineWidth = Math.max(2.4, r * 0.048);

            // Round Whale Body
            ctx.fillStyle = primary;
            ctx.beginPath();
            ctx.ellipse(0, r * 0.1, r * 0.9, r * 0.72, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();

            // White belly under-arc
            ctx.fillStyle = secondary;
            ctx.beginPath();
            ctx.ellipse(0, r * 0.42, r * 0.68, r * 0.34, 0, 0, Math.PI);
            ctx.closePath();
            ctx.fill();

            drawGlossHighlight(ctx, -r * 0.36, -r * 0.28, r * 0.22, r * 0.08, -0.35);
            drawKawaiiFace(ctx, 0, r * 0.14, r / 96, squishIntensity, mode, cheek);
            break;
        }

        case 'pineapple': {
            // Green spiky pineapple leaf crown
            ctx.fillStyle = accent;
            ctx.beginPath();
            ctx.moveTo(0, -r * 1.0);
            ctx.lineTo(r * 0.2, -r * 0.62);
            ctx.lineTo(r * 0.44, -r * 0.84);
            ctx.lineTo(r * 0.32, -r * 0.48);
            ctx.lineTo(-r * 0.32, -r * 0.48);
            ctx.lineTo(-r * 0.44, -r * 0.84);
            ctx.lineTo(-r * 0.2, -r * 0.62);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();

            // Plump Pineapple Oval
            const grad = ctx.createRadialGradient(-r * 0.2, -r * 0.1, r * 0.1, 0, r * 0.15, r * 0.85);
            grad.addColorStop(0, '#FFF3BF');
            grad.addColorStop(0.65, primary);
            grad.addColorStop(1, secondary);
            ctx.fillStyle = grad;
            ctx.beginPath();
            ctx.ellipse(0, r * 0.16, r * 0.78, r * 0.7, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();

            // Crosshatch diamond lines
            ctx.strokeStyle = 'rgba(217, 119, 6, 0.35)';
            ctx.lineWidth = Math.max(1.8, r * 0.03);
            [-0.3, 0, 0.3].forEach((off) => {
                ctx.beginPath();
                ctx.moveTo((off - 0.35) * r, -r * 0.3);
                ctx.lineTo((off + 0.35) * r, r * 0.6);
                ctx.moveTo((off + 0.35) * r, -r * 0.3);
                ctx.lineTo((off - 0.35) * r, r * 0.6);
                ctx.stroke();
            });
            ctx.strokeStyle = outline;
            ctx.lineWidth = Math.max(2.4, r * 0.048);

            drawKawaiiFace(ctx, 0, r * 0.2, r / 98, squishIntensity, mode, cheek);
            break;
        }

        case 'octopus': {
            // 5 Chubby Tentacle Pods along bottom
            ctx.fillStyle = secondary;
            [-0.62, -0.31, 0, 0.31, 0.62].forEach((tx) => {
                ctx.beginPath();
                ctx.arc(tx * r, r * 0.56, r * 0.24, 0, Math.PI * 2);
                ctx.fill();
                ctx.stroke();
            });

            // Big Round Octopus Dome Head
            const grad = ctx.createRadialGradient(-r * 0.25, -r * 0.25, r * 0.1, 0, 0, r * 0.85);
            grad.addColorStop(0, accent);
            grad.addColorStop(0.7, primary);
            grad.addColorStop(1, secondary);
            ctx.fillStyle = grad;
            ctx.beginPath();
            ctx.ellipse(0, -r * 0.02, r * 0.82, r * 0.68, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();

            drawGlossHighlight(ctx, -r * 0.34, -r * 0.36, r * 0.2, r * 0.09, -0.4);
            drawKawaiiFace(ctx, 0, r * 0.08, r / 95, squishIntensity, mode, cheek);
            break;
        }

        case 'dino': {
            // Cute rounded dorsal plates along side/top!
            ctx.fillStyle = secondary;
            [[-0.22, -0.76], [0.14, -0.74], [0.48, -0.58], [0.72, -0.3]].forEach(([dx, dy]) => {
                ctx.beginPath();
                ctx.arc(dx * r, dy * r, r * 0.16, 0, Math.PI * 2);
                ctx.fill();
                ctx.stroke();
            });

            // Plump Baby Dino Body
            ctx.fillStyle = primary;
            ctx.beginPath();
            ctx.ellipse(-r * 0.04, r * 0.1, r * 0.84, r * 0.74, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();

            // Cream tummy patch
            ctx.fillStyle = accent;
            ctx.beginPath();
            ctx.ellipse(-r * 0.06, r * 0.42, r * 0.5, r * 0.32, 0, 0, Math.PI * 2);
            ctx.fill();

            drawGlossHighlight(ctx, -r * 0.38, -r * 0.32, r * 0.18, r * 0.08, -0.4);
            drawKawaiiFace(ctx, -r * 0.08, r * 0.06, r / 96, squishIntensity, mode, cheek);
            break;
        }

        case 'mushroom': {
            // Chubby Cream Mushroom Stem
            ctx.fillStyle = secondary;
            ctx.beginPath();
            ctx.roundRect(-r * 0.48, r * 0.05, r * 0.96, r * 0.76, r * 0.34);
            ctx.fill();
            ctx.stroke();

            // Plump Red Mushroom Cap
            const grad = ctx.createRadialGradient(-r * 0.25, -r * 0.45, r * 0.1, 0, -r * 0.2, r * 0.95);
            grad.addColorStop(0, '#FF8FA3');
            grad.addColorStop(1, primary);
            ctx.fillStyle = grad;
            ctx.beginPath();
            ctx.moveTo(-r * 0.9, r * 0.12);
            ctx.bezierCurveTo(-r * 0.96, -r * 0.88, r * 0.96, -r * 0.88, r * 0.9, r * 0.12);
            ctx.quadraticCurveTo(0, r * 0.28, -r * 0.9, r * 0.12);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();

            // White polka dots on cap
            ctx.fillStyle = accent;
            [[-0.45, -0.22, 0.13], [0, -0.48, 0.15], [0.46, -0.2, 0.12], [0.16, -0.1, 0.09]].forEach(([px, py, pr]) => {
                ctx.beginPath();
                ctx.arc(px * r, py * r, pr * r, 0, Math.PI * 2);
                ctx.fill();
            });

            drawKawaiiFace(ctx, 0, r * 0.45, r / 112, squishIntensity, mode, cheek);
            break;
        }

        case 'crownpillow': {
            // Ultimate Royal Plush Golden Crown Cushion!
            const grad = ctx.createLinearGradient(0, -r * 0.8, 0, r * 0.75);
            grad.addColorStop(0, '#FFF3A1');
            grad.addColorStop(0.55, primary);
            grad.addColorStop(1, secondary);
            ctx.fillStyle = grad;

            ctx.beginPath();
            ctx.moveTo(-r * 0.82, r * 0.58);
            ctx.lineTo(-r * 0.92, -r * 0.44);
            ctx.lineTo(-r * 0.44, -r * 0.06);
            ctx.lineTo(0, -r * 0.68);
            ctx.lineTo(r * 0.44, -r * 0.06);
            ctx.lineTo(r * 0.92, -r * 0.44);
            ctx.lineTo(r * 0.82, r * 0.58);
            ctx.quadraticCurveTo(0, r * 0.76, -r * 0.82, r * 0.58);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();

            // Plush pom-pom spheres at 3 crown tips
            ctx.fillStyle = '#FFF9DB';
            [[-0.92, -0.48], [0, -0.74], [0.92, -0.48]].forEach(([px, py]) => {
                ctx.beginPath();
                ctx.arc(px * r, py * r, r * 0.13, 0, Math.PI * 2);
                ctx.fill();
                ctx.stroke();
            });

            // Ruby jewel in center forehead
            ctx.fillStyle = accent;
            ctx.beginPath();
            ctx.arc(0, -r * 0.14, r * 0.13, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();

            drawKawaiiFace(ctx, 0, r * 0.3, r / 102, squishIntensity, mode, cheek);
            break;
        }

        case 'klepon': {
            const grad = ctx.createRadialGradient(-r * 0.25, -r * 0.25, r * 0.1, 0, 0, r * 0.95);
            grad.addColorStop(0, '#B9F7C6');
            grad.addColorStop(0.7, primary);
            grad.addColorStop(1, secondary);
            ctx.fillStyle = grad;
            ctx.beginPath();
            ctx.arc(0, r * 0.05, r * 0.84, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();

            ctx.fillStyle = accent;
            ctx.beginPath();
            ctx.ellipse(0, -r * 0.58, r * 0.34, r * 0.16, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();

            ctx.fillStyle = '#FFFFFF';
            [
                [-0.55, -0.25, 0.4], [0.52, -0.28, -0.5], [-0.62, 0.18, -0.3],
                [0.58, 0.22, 0.6], [-0.3, -0.45, 0.2], [0.34, -0.42, -0.2],
                [-0.36, 0.54, 0.5], [0.38, 0.52, -0.4], [0, 0.62, 0.1],
            ].forEach(([cxp, cyp, rot]) => {
                ctx.save();
                ctx.translate(cxp * r, cyp * r);
                ctx.rotate(rot);
                ctx.beginPath();
                ctx.roundRect(-r * 0.08, -r * 0.028, r * 0.16, r * 0.056, r * 0.028);
                ctx.fill();
                ctx.restore();
            });
            drawGlossHighlight(ctx, -r * 0.34, -r * 0.32, r * 0.18, r * 0.08, -0.45);
            drawKawaiiFace(ctx, 0, r * 0.12, r / 96, squishIntensity, mode, cheek);
            break;
        }

        case 'onde': {
            const grad = ctx.createRadialGradient(-r * 0.25, -r * 0.28, r * 0.12, 0, 0, r * 0.92);
            grad.addColorStop(0, '#FFD88A');
            grad.addColorStop(0.7, primary);
            grad.addColorStop(1, secondary);
            ctx.fillStyle = grad;
            ctx.beginPath();
            ctx.arc(0, r * 0.04, r * 0.85, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();

            ctx.fillStyle = accent;
            [
                [-0.5, -0.42], [-0.2, -0.58], [0.18, -0.56], [0.48, -0.4],
                [-0.64, -0.08], [0.64, -0.06], [-0.54, 0.38], [0.54, 0.36],
                [-0.22, 0.58], [0.22, 0.58], [0, -0.35], [-0.35, -0.2], [0.35, -0.2],
            ].forEach(([sx, sy], idx) => {
                ctx.save();
                ctx.translate(sx * r, sy * r);
                ctx.rotate(idx * 0.7);
                ctx.beginPath();
                ctx.ellipse(0, 0, r * 0.048, r * 0.028, 0, 0, Math.PI * 2);
                ctx.fill();
                ctx.restore();
            });
            drawGlossHighlight(ctx, -r * 0.36, -r * 0.36, r * 0.2, r * 0.08, -0.45);
            drawKawaiiFace(ctx, 0, r * 0.12, r / 95, squishIntensity, mode, cheek);
            break;
        }

        case 'martabak': {
            ctx.fillStyle = primary;
            ctx.beginPath();
            ctx.roundRect(-r * 0.88, -r * 0.45, r * 1.76, r * 1.15, r * 0.24);
            ctx.fill();
            ctx.stroke();

            ctx.fillStyle = '#C97B2C';
            ctx.beginPath();
            ctx.roundRect(-r * 0.86, -r * 0.48, r * 1.72, r * 0.34, r * 0.18);
            ctx.fill();
            ctx.stroke();

            ctx.fillStyle = secondary;
            ctx.beginPath();
            ctx.roundRect(-r * 0.84, -r * 0.16, r * 1.68, r * 0.24, r * 0.08);
            ctx.fill();

            ctx.strokeStyle = accent;
            ctx.lineWidth = Math.max(2.6, r * 0.042);
            [-0.56, -0.28, 0, 0.28, 0.56].forEach((cxp, i) => {
                ctx.beginPath();
                ctx.moveTo(cxp * r - r * 0.1, -r * 0.08 + (i % 2) * r * 0.05);
                ctx.lineTo(cxp * r + r * 0.12, -r * 0.02);
                ctx.stroke();
            });
            ctx.strokeStyle = outline;
            ctx.lineWidth = Math.max(2.4, r * 0.048);

            drawGlossHighlight(ctx, -r * 0.42, -r * 0.34, r * 0.24, r * 0.06, -0.1);
            drawKawaiiFace(ctx, 0, r * 0.34, r / 102, squishIntensity, mode, cheek);
            break;
        }

        case 'boba': {
            ctx.fillStyle = '#EE5A6F';
            ctx.beginPath();
            ctx.roundRect(-r * 0.12, -r * 0.96, r * 0.24, r * 0.42, r * 0.05);
            ctx.fill();
            ctx.stroke();

            const grad = ctx.createLinearGradient(-r * 0.6, 0, r * 0.6, 0);
            grad.addColorStop(0, '#FFF5E6');
            grad.addColorStop(0.5, primary);
            grad.addColorStop(1, '#E6C39C');
            ctx.fillStyle = grad;
            ctx.beginPath();
            ctx.moveTo(-r * 0.64, -r * 0.54);
            ctx.lineTo(r * 0.64, -r * 0.54);
            ctx.lineTo(r * 0.5, r * 0.78);
            ctx.quadraticCurveTo(0, r * 0.88, -r * 0.5, r * 0.78);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();

            ctx.fillStyle = accent;
            [[-0.3, 0.6], [-0.1, 0.66], [0.12, 0.63], [0.3, 0.58], [-0.2, 0.46], [0.05, 0.48], [0.24, 0.44]].forEach(([bx, by]) => {
                ctx.beginPath();
                ctx.arc(bx * r, by * r, r * 0.085, 0, Math.PI * 2);
                ctx.fill();
            });

            ctx.fillStyle = '#FFFFFF';
            ctx.beginPath();
            ctx.roundRect(-r * 0.7, -r * 0.62, r * 1.4, r * 0.16, r * 0.08);
            ctx.fill();
            ctx.stroke();

            drawGlossHighlight(ctx, -r * 0.36, -r * 0.1, r * 0.08, r * 0.32, 0.05, 0.45);
            drawKawaiiFace(ctx, 0, r * 0.04, r / 108, squishIntensity, mode, cheek);
            break;
        }

        case 'icecream': {
            ctx.fillStyle = secondary;
            ctx.beginPath();
            ctx.moveTo(-r * 0.52, r * 0.05);
            ctx.lineTo(r * 0.52, r * 0.05);
            ctx.lineTo(0, r * 0.92);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();

            ctx.fillStyle = accent;
            ctx.beginPath();
            ctx.ellipse(0, -r * 0.06, r * 0.66, r * 0.42, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();

            ctx.fillStyle = primary;
            ctx.beginPath();
            ctx.arc(0, -r * 0.42, r * 0.54, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();

            drawGlossHighlight(ctx, -r * 0.2, -r * 0.62, r * 0.16, r * 0.08, -0.45);
            drawKawaiiFace(ctx, 0, -r * 0.38, r / 115, squishIntensity, mode, cheek);
            break;
        }

        case 'croissant': {
            const grad = ctx.createRadialGradient(0, -r * 0.2, r * 0.1, 0, 0, r);
            grad.addColorStop(0, secondary);
            grad.addColorStop(0.7, primary);
            grad.addColorStop(1, accent);

            ctx.fillStyle = accent;
            [[-0.68, 0.22, -0.5], [0.68, 0.22, 0.5]].forEach(([hx, hy, rot]) => {
                ctx.save();
                ctx.translate(hx * r, hy * r);
                ctx.rotate(rot);
                ctx.beginPath();
                ctx.ellipse(0, 0, r * 0.34, r * 0.24, 0, 0, Math.PI * 2);
                ctx.fill();
                ctx.stroke();
                ctx.restore();
            });

            ctx.fillStyle = primary;
            [[-0.4, 0.04, -0.25], [0.4, 0.04, 0.25]].forEach(([mx, my, rot]) => {
                ctx.save();
                ctx.translate(mx * r, my * r);
                ctx.rotate(rot);
                ctx.beginPath();
                ctx.ellipse(0, 0, r * 0.42, r * 0.34, 0, 0, Math.PI * 2);
                ctx.fill();
                ctx.stroke();
                ctx.restore();
            });

            ctx.fillStyle = grad;
            ctx.beginPath();
            ctx.ellipse(0, -r * 0.04, r * 0.48, r * 0.46, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();

            drawGlossHighlight(ctx, -r * 0.16, -r * 0.28, r * 0.2, r * 0.08, -0.2);
            drawKawaiiFace(ctx, 0, r * 0.04, r / 112, squishIntensity, mode, cheek);
            break;
        }

        case 'waffle': {
            ctx.fillStyle = primary;
            ctx.beginPath();
            ctx.roundRect(-r * 0.82, -r * 0.72, r * 1.64, r * 1.44, r * 0.28);
            ctx.fill();
            ctx.stroke();

            ctx.fillStyle = secondary;
            [-0.46, 0, 0.46].forEach((gx) => {
                [-0.42, -0.06].forEach((gy) => {
                    ctx.beginPath();
                    ctx.roundRect(gx * r - r * 0.14, gy * r - r * 0.1, r * 0.28, r * 0.2, r * 0.05);
                    ctx.fill();
                });
            });

            ctx.fillStyle = accent;
            ctx.beginPath();
            ctx.roundRect(-r * 0.24, -r * 0.56, r * 0.48, r * 0.32, r * 0.08);
            ctx.fill();
            ctx.stroke();

            drawKawaiiFace(ctx, 0, r * 0.34, r / 100, squishIntensity, mode, cheek);
            break;
        }

        case 'taiyaki': {
            ctx.fillStyle = primary;
            ctx.beginPath();
            ctx.moveTo(r * 0.46, 0);
            ctx.lineTo(r * 0.94, -r * 0.44);
            ctx.quadraticCurveTo(r * 0.84, 0, r * 0.94, r * 0.44);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();

            const grad = ctx.createRadialGradient(-r * 0.2, -r * 0.2, r * 0.1, -r * 0.1, 0, r * 0.9);
            grad.addColorStop(0, accent);
            grad.addColorStop(1, primary);
            ctx.fillStyle = grad;
            ctx.beginPath();
            ctx.ellipse(-r * 0.12, 0, r * 0.76, r * 0.58, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();

            ctx.strokeStyle = secondary;
            ctx.lineWidth = Math.max(2, r * 0.035);
            [[0.15, -0.18], [0.32, -0.02], [0.15, 0.16]].forEach(([sx, sy]) => {
                ctx.beginPath();
                ctx.arc(sx * r, sy * r, r * 0.12, -Math.PI * 0.45, Math.PI * 0.45);
                ctx.stroke();
            });
            ctx.strokeStyle = outline;
            ctx.lineWidth = Math.max(2.4, r * 0.048);

            drawGlossHighlight(ctx, -r * 0.38, -r * 0.32, r * 0.2, r * 0.07, -0.3);
            drawKawaiiFace(ctx, -r * 0.28, r * 0.06, r / 108, squishIntensity, mode, cheek);
            break;
        }

        case 'banana': {
            const grad = ctx.createLinearGradient(-r * 0.6, -r * 0.7, r * 0.6, r * 0.7);
            grad.addColorStop(0, '#FFF59E');
            grad.addColorStop(0.5, primary);
            grad.addColorStop(1, secondary);
            ctx.fillStyle = grad;

            ctx.beginPath();
            ctx.moveTo(-r * 0.38, -r * 0.84);
            ctx.bezierCurveTo(r * 0.72, -r * 0.58, r * 0.82, r * 0.55, -r * 0.28, r * 0.86);
            ctx.bezierCurveTo(-r * 0.58, r * 0.78, -r * 0.22, r * 0.32, -r * 0.2, 0);
            ctx.bezierCurveTo(-r * 0.18, -r * 0.35, -r * 0.62, -r * 0.72, -r * 0.38, -r * 0.84);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();

            ctx.fillStyle = '#7D4E24';
            ctx.beginPath();
            ctx.arc(-r * 0.38, -r * 0.84, r * 0.09, 0, Math.PI * 2);
            ctx.fill();

            drawGlossHighlight(ctx, r * 0.22, -r * 0.25, r * 0.09, r * 0.28, -0.15);
            drawKawaiiFace(ctx, r * 0.12, r * 0.06, r / 115, squishIntensity, mode, cheek);
            break;
        }

        case 'strawberry': {
            const grad = ctx.createRadialGradient(-r * 0.2, -r * 0.2, r * 0.1, 0, 0, r);
            grad.addColorStop(0, '#FF8AA1');
            grad.addColorStop(0.6, primary);
            grad.addColorStop(1, '#C9264A');
            ctx.fillStyle = grad;

            ctx.beginPath();
            ctx.moveTo(0, r * 0.88);
            ctx.bezierCurveTo(r * 0.92, r * 0.52, r * 0.96, -r * 0.55, 0, -r * 0.62);
            ctx.bezierCurveTo(-r * 0.96, -r * 0.55, -r * 0.92, r * 0.52, 0, r * 0.88);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();

            ctx.fillStyle = secondary;
            ctx.beginPath();
            ctx.moveTo(0, -r * 0.82);
            ctx.lineTo(r * 0.22, -r * 0.62);
            ctx.lineTo(r * 0.56, -r * 0.66);
            ctx.lineTo(r * 0.28, -r * 0.42);
            ctx.lineTo(0, -r * 0.52);
            ctx.lineTo(-r * 0.28, -r * 0.42);
            ctx.lineTo(-r * 0.56, -r * 0.66);
            ctx.lineTo(-r * 0.22, -r * 0.62);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();

            ctx.fillStyle = accent;
            [[-0.45, -0.15], [0.45, -0.15], [-0.32, 0.38], [0.32, 0.38], [0, -0.25], [0, 0.56]].forEach(([sx, sy]) => {
                ctx.beginPath();
                ctx.ellipse(sx * r, sy * r, r * 0.035, r * 0.055, 0, 0, Math.PI * 2);
                ctx.fill();
            });
            drawGlossHighlight(ctx, -r * 0.36, -r * 0.18, r * 0.18, r * 0.08, -0.5);
            drawKawaiiFace(ctx, 0, r * 0.12, r / 98, squishIntensity, mode, cheek);
            break;
        }

        case 'watermelon': {
            ctx.fillStyle = secondary;
            ctx.beginPath();
            ctx.moveTo(-r * 0.88, r * 0.42);
            ctx.quadraticCurveTo(0, r * 0.98, r * 0.88, r * 0.42);
            ctx.lineTo(0, -r * 0.78);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();

            ctx.fillStyle = primary;
            ctx.beginPath();
            ctx.moveTo(-r * 0.76, r * 0.34);
            ctx.quadraticCurveTo(0, r * 0.8, r * 0.76, r * 0.34);
            ctx.lineTo(0, -r * 0.74);
            ctx.closePath();
            ctx.fill();

            ctx.fillStyle = accent;
            [[-0.22, -0.15], [0.22, -0.15], [0, -0.35], [-0.38, 0.15], [0.38, 0.15]].forEach(([sx, sy]) => {
                ctx.beginPath();
                ctx.ellipse(sx * r, sy * r, r * 0.038, r * 0.06, 0, 0, Math.PI * 2);
                ctx.fill();
            });
            drawKawaiiFace(ctx, 0, r * 0.24, r / 106, squishIntensity, mode, cheek);
            break;
        }

        case 'mango': {
            const grad = ctx.createLinearGradient(-r * 0.5, -r * 0.75, r * 0.5, r * 0.8);
            grad.addColorStop(0, secondary);
            grad.addColorStop(0.55, primary);
            grad.addColorStop(1, '#FFE869');
            ctx.fillStyle = grad;

            ctx.beginPath();
            ctx.moveTo(-r * 0.1, -r * 0.8);
            ctx.bezierCurveTo(r * 0.88, -r * 0.78, r * 0.88, r * 0.45, r * 0.18, r * 0.84);
            ctx.bezierCurveTo(-r * 0.55, r * 0.92, -r * 0.9, r * 0.18, -r * 0.68, -r * 0.42);
            ctx.quadraticCurveTo(-r * 0.52, -r * 0.78, -r * 0.1, -r * 0.8);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();

            ctx.fillStyle = accent;
            ctx.beginPath();
            ctx.ellipse(r * 0.22, -r * 0.78, r * 0.26, r * 0.11, -0.35, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();

            drawGlossHighlight(ctx, -r * 0.34, -r * 0.34, r * 0.22, r * 0.09, -0.5);
            drawKawaiiFace(ctx, -r * 0.04, r * 0.1, r / 98, squishIntensity, mode, cheek);
            break;
        }

        case 'avocado': {
            ctx.fillStyle = secondary;
            ctx.beginPath();
            ctx.moveTo(0, -r * 0.84);
            ctx.bezierCurveTo(r * 0.62, -r * 0.82, r * 0.88, r * 0.15, r * 0.72, r * 0.58);
            ctx.quadraticCurveTo(0, r * 1.02, -r * 0.72, r * 0.58);
            ctx.bezierCurveTo(-r * 0.88, r * 0.15, -r * 0.62, -r * 0.82, 0, -r * 0.84);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();

            ctx.fillStyle = primary;
            ctx.beginPath();
            ctx.moveTo(0, -r * 0.72);
            ctx.bezierCurveTo(r * 0.5, -r * 0.7, r * 0.74, r * 0.15, r * 0.6, r * 0.52);
            ctx.quadraticCurveTo(0, r * 0.88, -r * 0.6, r * 0.52);
            ctx.bezierCurveTo(-r * 0.74, r * 0.15, -r * 0.5, -r * 0.7, 0, -r * 0.72);
            ctx.closePath();
            ctx.fill();

            ctx.fillStyle = accent;
            ctx.beginPath();
            ctx.arc(0, r * 0.34, r * 0.32, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();
            drawGlossHighlight(ctx, -r * 0.1, r * 0.22, r * 0.1, r * 0.05, -0.4, 0.45);
            drawKawaiiFace(ctx, 0, -r * 0.24, r / 118, squishIntensity, mode, cheek);
            break;
        }

        case 'bunny': {
            [[-0.36, -0.52, -0.18], [0.36, -0.52, 0.18]].forEach(([ex, ey, rot]) => {
                ctx.save();
                ctx.translate(ex * r, ey * r);
                ctx.rotate(rot);
                ctx.fillStyle = primary;
                ctx.beginPath();
                ctx.ellipse(0, -r * 0.22, r * 0.22, r * 0.46, 0, 0, Math.PI * 2);
                ctx.fill();
                ctx.stroke();

                ctx.fillStyle = secondary;
                ctx.beginPath();
                ctx.ellipse(0, -r * 0.22, r * 0.11, r * 0.3, 0, 0, Math.PI * 2);
                ctx.fill();
                ctx.restore();
            });

            const grad = ctx.createRadialGradient(-r * 0.2, -r * 0.1, r * 0.1, 0, r * 0.1, r * 0.95);
            grad.addColorStop(0, '#FFFFFF');
            grad.addColorStop(1, '#FFE4EE');
            ctx.fillStyle = grad;
            ctx.beginPath();
            ctx.ellipse(0, r * 0.18, r * 0.88, r * 0.68, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();

            drawGlossHighlight(ctx, -r * 0.34, -r * 0.18, r * 0.18, r * 0.07, -0.35, 0.7);
            drawKawaiiFace(ctx, 0, r * 0.22, r / 94, squishIntensity, mode, cheek);
            break;
        }

        case 'duck': {
            ctx.fillStyle = primary;
            ctx.beginPath();
            ctx.moveTo(-r * 0.08, -r * 0.72);
            ctx.quadraticCurveTo(0, -r * 0.98, r * 0.16, -r * 0.84);
            ctx.quadraticCurveTo(r * 0.08, -r * 0.7, 0.06 * r, -r * 0.7);
            ctx.fill();
            ctx.stroke();

            const grad = ctx.createRadialGradient(-r * 0.25, -r * 0.25, r * 0.1, 0, 0, r);
            grad.addColorStop(0, accent);
            grad.addColorStop(0.7, primary);
            grad.addColorStop(1, '#F2BE18');
            ctx.fillStyle = grad;
            ctx.beginPath();
            ctx.ellipse(0, r * 0.08, r * 0.88, r * 0.76, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();

            ctx.fillStyle = '#FFD22B';
            [[-0.78, 0.14, 0.3], [0.78, 0.14, -0.3]].forEach(([wx, wy, rot]) => {
                ctx.save();
                ctx.translate(wx * r, wy * r);
                ctx.rotate(rot);
                ctx.beginPath();
                ctx.ellipse(0, 0, r * 0.16, r * 0.28, 0, 0, Math.PI * 2);
                ctx.fill();
                ctx.stroke();
                ctx.restore();
            });

            drawGlossHighlight(ctx, -r * 0.34, -r * 0.34, r * 0.2, r * 0.08, -0.4);
            drawKawaiiFace(ctx, 0, r * 0.06, r / 94, squishIntensity, mode, cheek);

            ctx.fillStyle = secondary;
            ctx.beginPath();
            ctx.ellipse(0, r * 0.14, r * 0.18, r * 0.1, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();
            break;
        }

        case 'hamster': {
            ctx.fillStyle = primary;
            [[-0.58, -0.54], [0.58, -0.54]].forEach(([ex, ey]) => {
                ctx.beginPath();
                ctx.arc(ex * r, ey * r, r * 0.22, 0, Math.PI * 2);
                ctx.fill();
                ctx.stroke();
            });

            ctx.fillStyle = primary;
            ctx.beginPath();
            ctx.ellipse(0, -r * 0.08, r * 0.78, r * 0.66, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();

            ctx.fillStyle = secondary;
            ctx.beginPath();
            ctx.ellipse(-r * 0.38, r * 0.24, r * 0.54, r * 0.44, 0, 0, Math.PI * 2);
            ctx.ellipse(r * 0.38, r * 0.24, r * 0.54, r * 0.44, 0, 0, Math.PI * 2);
            ctx.fill();

            ctx.beginPath();
            ctx.ellipse(0, r * 0.16, r * 0.92, r * 0.62, 0, 0, Math.PI);
            ctx.stroke();

            drawGlossHighlight(ctx, -r * 0.28, -r * 0.44, r * 0.18, r * 0.07, -0.25);
            drawKawaiiFace(ctx, 0, r * 0.1, r / 92, squishIntensity, mode, cheek);
            break;
        }

        case 'panda': {
            ctx.fillStyle = secondary;
            [[-0.62, -0.56], [0.62, -0.56]].forEach(([ex, ey]) => {
                ctx.beginPath();
                ctx.arc(ex * r, ey * r, r * 0.27, 0, Math.PI * 2);
                ctx.fill();
                ctx.stroke();
            });

            ctx.fillStyle = primary;
            ctx.beginPath();
            ctx.ellipse(0, r * 0.06, r * 0.9, r * 0.76, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();

            ctx.fillStyle = secondary;
            [[-0.25, 0.02, -0.35], [0.25, 0.02, 0.35]].forEach(([px, py, rot]) => {
                ctx.save();
                ctx.translate(px * r, py * r);
                ctx.rotate(rot);
                ctx.beginPath();
                ctx.ellipse(0, 0, r * 0.17, r * 0.13, 0, 0, Math.PI * 2);
                ctx.fill();
                ctx.restore();
            });

            ctx.fillStyle = accent;
            ctx.beginPath();
            ctx.ellipse(r * 0.14, -r * 0.72, r * 0.2, r * 0.08, -0.35, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();

            drawKawaiiFace(ctx, 0, r * 0.1, r / 94, squishIntensity, mode, cheek);
            if (squishIntensity <= 0.3) {
                ctx.fillStyle = '#FFFFFF';
                ctx.beginPath();
                ctx.arc(-r * 0.22, r * 0.04, r * 0.032, 0, Math.PI * 2);
                ctx.arc(r * 0.18, r * 0.04, r * 0.032, 0, Math.PI * 2);
                ctx.fill();
            }
            break;
        }

        case 'star': {
            const grad = ctx.createLinearGradient(-r * 0.8, -r * 0.8, r * 0.8, r * 0.8);
            grad.addColorStop(0, primary);
            grad.addColorStop(0.55, secondary);
            grad.addColorStop(1, '#70D6FF');
            ctx.fillStyle = grad;

            ctx.beginPath();
            const spikes = 5;
            const outerR = r * 0.94;
            const innerR = r * 0.54;
            for (let i = 0; i < spikes * 2; i++) {
                const rad = i % 2 === 0 ? outerR : innerR;
                const ang = (i * Math.PI) / spikes - Math.PI / 2;
                const px = Math.cos(ang) * rad;
                const py = Math.sin(ang) * rad;
                if (i === 0) ctx.moveTo(px, py);
                else ctx.quadraticCurveTo(Math.cos(ang - 0.15) * rad * 0.92, Math.sin(ang - 0.15) * rad * 0.92, px, py);
            }
            ctx.closePath();
            ctx.fill();
            ctx.stroke();

            ctx.fillStyle = accent;
            [[-0.3, -0.35, 0.05], [0.36, -0.22, 0.04], [-0.42, 0.2, 0.035]].forEach(([sx, sy, sr]) => {
                ctx.beginPath();
                ctx.arc(sx * r, sy * r, sr * r, 0, Math.PI * 2);
                ctx.fill();
            });
            drawGlossHighlight(ctx, -r * 0.16, -r * 0.44, r * 0.14, r * 0.06, -0.4);
            drawKawaiiFace(ctx, 0, r * 0.12, r / 106, squishIntensity, mode, cheek);
            break;
        }

        case 'donut': {
            const grad = ctx.createRadialGradient(-r * 0.25, -r * 0.25, r * 0.15, 0, 0, r);
            grad.addColorStop(0, '#FFE2B3');
            grad.addColorStop(1, primary);
            ctx.fillStyle = grad;
            ctx.beginPath();
            ctx.arc(0, 0, r * 0.9, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();

            ctx.fillStyle = secondary;
            ctx.beginPath();
            for (let i = 0; i <= 36; i++) {
                const a = (i / 36) * Math.PI * 2;
                const wave = 0.74 + Math.sin(a * 7) * 0.06;
                const px = Math.cos(a) * r * wave;
                const py = Math.sin(a) * r * wave;
                if (i === 0) ctx.moveTo(px, py);
                else ctx.lineTo(px, py);
            }
            ctx.closePath();
            ctx.fill();
            ctx.stroke();

            ctx.fillStyle = '#F7EFE4';
            ctx.beginPath();
            ctx.arc(0, 0, r * 0.26, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();

            const sprColors = ['#E84F7D', '#47B881', '#F5B841', '#5492EB'];
            [[-0.48, -0.25, 0.5], [0.46, -0.28, -0.4], [0, -0.55, 0.1], [-0.42, 0.32, -0.6], [0.44, 0.28, 0.6], [0.16, -0.48, 0.8]].forEach(([sx, sy, rot], i) => {
                ctx.save();
                ctx.translate(sx * r, sy * r);
                ctx.rotate(rot);
                ctx.fillStyle = sprColors[i % sprColors.length];
                ctx.beginPath();
                ctx.roundRect(-r * 0.08, -r * 0.03, r * 0.16, r * 0.06, r * 0.03);
                ctx.fill();
                ctx.restore();
            });
            drawGlossHighlight(ctx, -r * 0.35, -r * 0.44, r * 0.2, r * 0.075, -0.45);
            drawKawaiiFace(ctx, 0, r * 0.45, r / 128, squishIntensity, mode, cheek);
            break;
        }

        case 'cat': {
            ctx.fillStyle = primary;
            ctx.beginPath();
            ctx.moveTo(-r * 0.72, -r * 0.24);
            ctx.quadraticCurveTo(-r * 0.78, -r * 0.92, -r * 0.26, -r * 0.64);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();

            ctx.beginPath();
            ctx.moveTo(r * 0.72, -r * 0.24);
            ctx.quadraticCurveTo(r * 0.78, -r * 0.92, r * 0.26, -r * 0.64);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();

            ctx.fillStyle = '#FFBACD';
            ctx.beginPath();
            ctx.moveTo(-r * 0.61, -r * 0.32);
            ctx.quadraticCurveTo(-r * 0.65, -r * 0.72, -r * 0.36, -r * 0.56);
            ctx.closePath();
            ctx.fill();
            ctx.beginPath();
            ctx.moveTo(r * 0.61, -r * 0.32);
            ctx.quadraticCurveTo(r * 0.65, -r * 0.72, r * 0.36, -r * 0.56);
            ctx.closePath();
            ctx.fill();

            const grad = ctx.createRadialGradient(-r * 0.2, -r * 0.25, r * 0.12, 0, 0, r);
            grad.addColorStop(0, '#DCFFE5');
            grad.addColorStop(0.7, primary);
            grad.addColorStop(1, secondary);
            ctx.fillStyle = grad;
            ctx.beginPath();
            ctx.ellipse(0, r * 0.08, r * 0.92, r * 0.76, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();

            ctx.fillStyle = secondary;
            [-0.14, 0, 0.14].forEach((fx) => {
                ctx.beginPath();
                ctx.roundRect(fx * r - r * 0.035, -r * 0.66, r * 0.07, r * 0.2, r * 0.04);
                ctx.fill();
            });

            ctx.strokeStyle = outline;
            ctx.lineWidth = Math.max(1.8, r * 0.03);
            [-1, 1].forEach((dir) => {
                ctx.beginPath();
                ctx.moveTo(dir * r * 0.56, r * 0.06);
                ctx.lineTo(dir * r * 0.82, 0);
                ctx.moveTo(dir * r * 0.56, r * 0.18);
                ctx.lineTo(dir * r * 0.82, r * 0.22);
                ctx.stroke();
            });
            drawGlossHighlight(ctx, -r * 0.36, -r * 0.32, r * 0.2, r * 0.08, -0.35);
            drawKawaiiFace(ctx, 0, r * 0.14, r / 92, squishIntensity, mode, cheek);
            break;
        }

        case 'cupcake': {
            ctx.fillStyle = secondary;
            ctx.beginPath();
            ctx.moveTo(-r * 0.7, r * 0.04);
            ctx.lineTo(-r * 0.54, r * 0.78);
            ctx.quadraticCurveTo(0, r * 0.88, r * 0.54, r * 0.78);
            ctx.lineTo(r * 0.7, r * 0.04);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();

            const grad = ctx.createRadialGradient(-r * 0.2, -r * 0.3, r * 0.1, 0, -r * 0.15, r * 0.9);
            grad.addColorStop(0, '#C78563');
            grad.addColorStop(1, primary);
            ctx.fillStyle = grad;

            ctx.beginPath();
            ctx.ellipse(0, -r * 0.04, r * 0.84, r * 0.36, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();

            ctx.beginPath();
            ctx.ellipse(0, -r * 0.32, r * 0.62, r * 0.28, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();

            ctx.fillStyle = accent;
            ctx.beginPath();
            ctx.arc(0, -r * 0.62, r * 0.2, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();
            drawGlossHighlight(ctx, -r * 0.07, -r * 0.68, r * 0.07, r * 0.04, -0.4, 0.75);
            drawKawaiiFace(ctx, 0, r * 0.42, r / 110, squishIntensity, mode, cheek);
            break;
        }

        case 'peach': {
            ctx.fillStyle = accent;
            ctx.beginPath();
            ctx.ellipse(r * 0.34, -r * 0.68, r * 0.3, r * 0.14, -0.45, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();

            const grad = ctx.createLinearGradient(0, -r * 0.85, 0, r * 0.85);
            grad.addColorStop(0, secondary);
            grad.addColorStop(0.55, primary);
            grad.addColorStop(1, '#FFF0D6');
            ctx.fillStyle = grad;
            ctx.beginPath();
            ctx.moveTo(0, -r * 0.76);
            ctx.bezierCurveTo(r * 0.96, -r * 0.82, r * 1.05, r * 0.56, 0, r * 0.82);
            ctx.bezierCurveTo(-r * 1.05, r * 0.56, -r * 0.96, -r * 0.82, 0, -r * 0.76);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();

            drawGlossHighlight(ctx, -r * 0.34, -r * 0.36, r * 0.2, r * 0.1, -0.45);
            drawKawaiiFace(ctx, 0, r * 0.15, r / 94, squishIntensity, mode, cheek);
            break;
        }

        case 'bear': {
            ctx.fillStyle = primary;
            ctx.beginPath();
            ctx.arc(-r * 0.62, -r * 0.56, r * 0.28, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();
            ctx.beginPath();
            ctx.arc(r * 0.62, -r * 0.56, r * 0.28, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();

            ctx.fillStyle = secondary;
            ctx.beginPath();
            ctx.arc(-r * 0.62, -r * 0.56, r * 0.15, 0, Math.PI * 2);
            ctx.arc(r * 0.62, -r * 0.56, r * 0.15, 0, Math.PI * 2);
            ctx.fill();

            const grad = ctx.createRadialGradient(-r * 0.2, -r * 0.25, r * 0.1, 0, 0, r);
            grad.addColorStop(0, '#F5C48B');
            grad.addColorStop(1, primary);
            ctx.fillStyle = grad;
            ctx.beginPath();
            ctx.ellipse(0, r * 0.06, r * 0.88, r * 0.78, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();

            ctx.fillStyle = secondary;
            ctx.beginPath();
            ctx.ellipse(0, r * 0.22, r * 0.32, r * 0.22, 0, 0, Math.PI * 2);
            ctx.fill();

            drawGlossHighlight(ctx, -r * 0.32, -r * 0.36, r * 0.2, r * 0.08, -0.35);
            drawKawaiiFace(ctx, 0, r * 0.1, r / 92, squishIntensity, mode, cheek);
            break;
        }

        case 'cake': {
            ctx.fillStyle = primary;
            ctx.beginPath();
            ctx.roundRect(-r * 0.82, -r * 0.42, r * 1.64, r * 1.15, r * 0.22);
            ctx.fill();
            ctx.stroke();

            ctx.fillStyle = secondary;
            ctx.fillRect(-r * 0.78, r * 0.05, r * 1.56, r * 0.2);

            ctx.fillStyle = secondary;
            ctx.beginPath();
            ctx.roundRect(-r * 0.85, -r * 0.5, r * 1.7, r * 0.28, r * 0.14);
            ctx.fill();
            ctx.stroke();

            ctx.fillStyle = accent;
            ctx.beginPath();
            ctx.arc(-r * 0.3, -r * 0.62, r * 0.16, 0, Math.PI * 2);
            ctx.arc(r * 0.3, -r * 0.62, r * 0.16, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();

            drawGlossHighlight(ctx, -r * 0.36, -r * 0.42, r * 0.2, r * 0.06, -0.1);
            drawKawaiiFace(ctx, 0, r * 0.2, r / 98, squishIntensity, mode, cheek);
            break;
        }

        case 'paw': {
            const toes = [
                [-0.56, -0.34, 0.24],
                [-0.2, -0.58, 0.25],
                [0.2, -0.58, 0.25],
                [0.56, -0.34, 0.24],
            ];
            ctx.fillStyle = primary;
            toes.forEach(([tx, ty, tr]) => {
                ctx.beginPath();
                ctx.arc(tx * r, ty * r, tr * r, 0, Math.PI * 2);
                ctx.fill();
                ctx.stroke();
            });

            const grad = ctx.createRadialGradient(-r * 0.2, -r * 0.1, r * 0.1, 0, r * 0.15, r * 0.9);
            grad.addColorStop(0, '#FFFFFF');
            grad.addColorStop(1, primary);
            ctx.fillStyle = grad;
            ctx.beginPath();
            ctx.ellipse(0, r * 0.18, r * 0.86, r * 0.64, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();

            ctx.fillStyle = secondary;
            toes.forEach(([tx, ty, tr]) => {
                ctx.beginPath();
                ctx.arc(tx * r, ty * r, tr * r * 0.56, 0, Math.PI * 2);
                ctx.fill();
            });

            ctx.beginPath();
            ctx.ellipse(0, r * 0.26, r * 0.46, r * 0.34, 0, 0, Math.PI * 2);
            ctx.fill();
            drawGlossHighlight(ctx, -r * 0.26, -r * 0.06, r * 0.18, r * 0.07, -0.35);
            drawKawaiiFace(ctx, 0, r * 0.26, r / 112, squishIntensity, mode, '#E83C72');
            break;
        }

        case 'cloud': {
            const grad = ctx.createLinearGradient(-r * 0.9, -r * 0.5, r * 0.9, r * 0.6);
            grad.addColorStop(0, primary);
            grad.addColorStop(0.55, '#F2D6FF');
            grad.addColorStop(1, secondary);
            ctx.fillStyle = grad;

            ctx.beginPath();
            ctx.arc(-r * 0.48, r * 0.08, r * 0.46, 0, Math.PI * 2);
            ctx.arc(r * 0.48, r * 0.08, r * 0.46, 0, Math.PI * 2);
            ctx.arc(-r * 0.18, -r * 0.24, r * 0.48, 0, Math.PI * 2);
            ctx.arc(r * 0.24, -r * 0.2, r * 0.44, 0, Math.PI * 2);
            ctx.arc(0, r * 0.22, r * 0.46, 0, Math.PI * 2);
            ctx.fill();

            ctx.beginPath();
            ctx.arc(-r * 0.48, r * 0.08, r * 0.46, Math.PI * 0.5, Math.PI * 1.48);
            ctx.arc(-r * 0.18, -r * 0.24, r * 0.48, Math.PI * 1.12, Math.PI * 1.88);
            ctx.arc(r * 0.24, -r * 0.2, r * 0.44, Math.PI * 1.32, Math.PI * 2.02);
            ctx.arc(r * 0.48, r * 0.08, r * 0.46, Math.PI * 1.6, Math.PI * 2.5);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();

            drawGlossHighlight(ctx, -r * 0.22, -r * 0.42, r * 0.22, r * 0.08, -0.2);
            drawKawaiiFace(ctx, 0, r * 0.12, r / 96, squishIntensity, mode, cheek);
            break;
        }

        case 'pudding': {
            const grad = ctx.createLinearGradient(0, -r * 0.65, 0, r * 0.75);
            grad.addColorStop(0, '#C2F2C2');
            grad.addColorStop(1, primary);
            ctx.fillStyle = grad;

            ctx.beginPath();
            ctx.moveTo(-r * 0.58, -r * 0.56);
            ctx.quadraticCurveTo(0, -r * 0.74, r * 0.58, -r * 0.56);
            ctx.lineTo(r * 0.88, r * 0.56);
            ctx.quadraticCurveTo(0, r * 0.84, -r * 0.88, r * 0.56);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();

            ctx.fillStyle = secondary;
            ctx.beginPath();
            ctx.moveTo(-r * 0.64, -r * 0.34);
            ctx.quadraticCurveTo(-r * 0.56, -r * 0.68, 0, -r * 0.66);
            ctx.quadraticCurveTo(r * 0.56, -r * 0.68, r * 0.64, -r * 0.34);
            ctx.quadraticCurveTo(r * 0.36, -r * 0.12, r * 0.18, -r * 0.32);
            ctx.quadraticCurveTo(0, -r * 0.06, -r * 0.2, -r * 0.3);
            ctx.quadraticCurveTo(-r * 0.44, -r * 0.14, -r * 0.64, -r * 0.34);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();

            drawGlossHighlight(ctx, -r * 0.22, -r * 0.5, r * 0.22, r * 0.07, -0.2, 0.52);
            drawKawaiiFace(ctx, 0, r * 0.22, r / 94, squishIntensity, mode, cheek);
            break;
        }

        case 'macaron': {
            ctx.fillStyle = primary;
            ctx.beginPath();
            ctx.ellipse(0, r * 0.38, r * 0.86, r * 0.36, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();

            ctx.fillStyle = secondary;
            ctx.beginPath();
            ctx.roundRect(-r * 0.86, -r * 0.08, r * 1.72, r * 0.42, r * 0.2);
            ctx.fill();
            ctx.stroke();

            const grad = ctx.createRadialGradient(-r * 0.25, -r * 0.35, r * 0.1, 0, -r * 0.24, r * 0.9);
            grad.addColorStop(0, '#EBE0FF');
            grad.addColorStop(1, primary);
            ctx.fillStyle = grad;
            ctx.beginPath();
            ctx.ellipse(0, -r * 0.24, r * 0.88, r * 0.44, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();

            ctx.fillStyle = accent;
            [-0.4, 0, 0.4].forEach((px) => {
                ctx.beginPath();
                ctx.arc(px * r, r * 0.12, r * 0.075, 0, Math.PI * 2);
                ctx.fill();
            });
            drawGlossHighlight(ctx, -r * 0.3, -r * 0.42, r * 0.24, r * 0.09, -0.2);
            drawKawaiiFace(ctx, 0, -r * 0.2, r / 106, squishIntensity, mode, cheek);
            break;
        }

        case 'unicorn': {
            ctx.fillStyle = primary;
            [[-0.52, -0.58, -0.35], [0.52, -0.58, 0.35]].forEach(([ex, ey, rot]) => {
                ctx.save();
                ctx.translate(ex * r, ey * r);
                ctx.rotate(rot);
                ctx.beginPath();
                ctx.moveTo(-r * 0.16, r * 0.18);
                ctx.lineTo(0, -r * 0.28);
                ctx.lineTo(r * 0.16, r * 0.18);
                ctx.closePath();
                ctx.fill();
                ctx.stroke();
                ctx.restore();
            });

            ctx.fillStyle = accent;
            ctx.beginPath();
            ctx.moveTo(-r * 0.15, -r * 0.56);
            ctx.lineTo(0, -r * 1.02);
            ctx.lineTo(r * 0.15, -r * 0.56);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();

            const grad = ctx.createLinearGradient(-r * 0.9, -r * 0.6, r * 0.9, r * 0.7);
            grad.addColorStop(0, '#FFCFE9');
            grad.addColorStop(0.5, '#FFF3BA');
            grad.addColorStop(1, secondary);
            ctx.fillStyle = grad;
            ctx.beginPath();
            ctx.arc(0, r * 0.08, r * 0.84, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();

            ctx.fillStyle = '#F7EFE4';
            ctx.beginPath();
            ctx.arc(0, r * 0.08, r * 0.23, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();

            drawGlossHighlight(ctx, -r * 0.34, -r * 0.34, r * 0.22, r * 0.08, -0.45);
            drawKawaiiFace(ctx, 0, r * 0.48, r / 124, squishIntensity, mode, cheek);
            break;
        }

        default: {
            ctx.fillStyle = primary;
            ctx.beginPath();
            ctx.arc(0, 0, r * 0.85, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();
            drawKawaiiFace(ctx, 0, r * 0.1, r / 96, squishIntensity, mode, cheek);
        }
    }

    ctx.restore();
}

export function getSquishyThumbnail(squishy, size = 148) {
    const key = `${squishy.id}_${size}`;
    if (thumbCache.has(key)) return thumbCache.get(key);

    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d');
    drawBaseSquishyArtwork(ctx, squishy, {
        cx: size / 2,
        cy: size * 0.54,
        radius: size * 0.36,
        squishIntensity: 0,
        drawShadow: true,
    });
    const url = canvas.toDataURL('image/png');
    thumbCache.set(key, url);
    return url;
}

// ==================== 8-STYLE 11x11 SOFT-BODY MESH SQUISH TEST CONTROLLER ====================
const GRID_N = 10;
const BUFFER_SIZE = 280;

export class SquishTestController {
    constructor(canvas, { onTelemetry, audioEngine }) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        this.onTelemetry = onTelemetry;
        this.audioEngine = audioEngine;

        this.offCanvas = document.createElement('canvas');
        this.offCanvas.width = BUFFER_SIZE;
        this.offCanvas.height = BUFFER_SIZE;
        this.offCtx = this.offCanvas.getContext('2d');

        this.squishy = null;
        this.mode = 'poke'; // poke | pinch | fist | stretch | roll | twist | smash | shake
        this.modesTried = new Set();

        this.isPressing = false;
        this.pointerX = 0;
        this.pointerY = 0;
        this.prevPointerX = 0;
        this.prevPointerY = 0;
        this.startNormX = 0;
        this.startNormY = 0;

        // 8 Distinct Deformation Channels!
        this.dents = []; // Multi-poke finger holes (up to 8!)
        this.pinchState = { nx: 0, ny: 0, amount: 0 }; // Two-finger cheek pinch
        this.fistAmount = 0;
        this.stretchX = 0;
        this.stretchY = 0;
        this.rollState = { pos: 0, depth: 0 }; // Rolling pin wave position (-1..1) & depth
        this.twistAngle = 0;
        this.smashAmount = 0;
        this.shakeState = { amp: 0, phase: 0 }; // Jelly shake oscillation
        this.jigglePhase = 0;
        this.jiggleAmp = 0;

        this.isRecovering = false;
        this.recoveryElapsed = 0;
        this.lastRecordedRiseTime = 0;
        this.particles = [];
        this.rafId = null;
        this.lastTime = 0;
        this.particleCooldown = 0;
        this.hasCompletedFullTest = false;

        this._bindEvents();
    }

    setSquishy(squishy) {
        this.squishy = squishy;
        this.modesTried = new Set();
        this.resetDeformation();
    }

    setMode(mode) {
        this.mode = mode;
        this._emitTelemetry();
    }

    resetDeformation() {
        this.isPressing = false;
        this.dents = [];
        this.pinchState = { nx: 0, ny: 0, amount: 0 };
        this.fistAmount = 0;
        this.stretchX = 0;
        this.stretchY = 0;
        this.rollState = { pos: 0, depth: 0 };
        this.twistAngle = 0;
        this.smashAmount = 0;
        this.shakeState = { amp: 0, phase: 0 };
        this.jiggleAmp = 0;
        this.isRecovering = false;
        this.recoveryElapsed = 0;
        this.lastRecordedRiseTime = 0;
        this.particles = [];
        this.hasCompletedFullTest = false;
        this._emitTelemetry();
    }

    start() {
        if (this.rafId) return;
        this.lastTime = performance.now();
        const loop = (now) => {
            const dt = Math.min(0.05, (now - this.lastTime) / 1000);
            this.lastTime = now;
            this._update(dt);
            this._render();
            this.rafId = requestAnimationFrame(loop);
        };
        this.rafId = requestAnimationFrame(loop);
    }

    stop() {
        if (this.rafId) {
            cancelAnimationFrame(this.rafId);
            this.rafId = null;
        }
        this.isPressing = false;
        this.audioEngine?.stopSquish();
        this.audioEngine?.stopRise();
    }

    _getCanvasCoords(e) {
        const rect = this.canvas.getBoundingClientRect();
        const scaleX = this.canvas.width / rect.width;
        const scaleY = this.canvas.height / rect.height;
        return {
            x: (e.clientX - rect.left) * scaleX,
            y: (e.clientY - rect.top) * scaleY,
        };
    }

    _getStageGeometry() {
        const w = this.canvas.width;
        const h = this.canvas.height;
        const size = Math.min(w, h) * 0.84;
        return {
            cx: w / 2,
            cy: h * 0.51,
            half: size / 2,
        };
    }

    _getTotalIntensity() {
        const maxDent = this.dents.reduce((m, d) => Math.max(m, d.depth), 0);
        const stretchMag = Math.min(1, Math.hypot(this.stretchX, this.stretchY) / 0.85);
        const twistMag = Math.min(1, Math.abs(this.twistAngle) / 1.45);
        return Math.min(
            1,
            Math.max(
                maxDent,
                this.pinchState.amount,
                this.fistAmount,
                stretchMag,
                this.rollState.depth,
                twistMag,
                this.smashAmount,
                this.shakeState.amp
            )
        );
    }

    _bindEvents() {
        const onDown = (e) => {
            if (!this.squishy) return;
            e.preventDefault();
            this.canvas.setPointerCapture?.(e.pointerId);

            const pt = this._getCanvasCoords(e);
            const { cx, cy, half } = this._getStageGeometry();
            const nx = Math.max(-0.85, Math.min(0.85, (pt.x - cx) / half));
            const ny = Math.max(-0.85, Math.min(0.85, (pt.y - cy) / half));

            this.pointerX = pt.x;
            this.pointerY = pt.y;
            this.prevPointerX = pt.x;
            this.prevPointerY = pt.y;
            this.startNormX = nx;
            this.startNormY = ny;

            this.isPressing = true;
            this.isRecovering = false;
            this.recoveryElapsed = 0;
            this.modesTried.add(this.mode);

            if (this.mode === 'poke') {
                this.dents.forEach((d) => { d.active = false; });
                const nearby = this.dents.find((d) => Math.hypot(d.nx - nx, d.ny - ny) < 0.16);
                if (nearby) {
                    nearby.nx = nx;
                    nearby.ny = ny;
                    nearby.active = true;
                    nearby.depth = Math.min(1, nearby.depth + 0.35);
                } else {
                    if (this.dents.length >= 8) this.dents.shift();
                    this.dents.push({ nx, ny, depth: 0.34, active: true });
                }
            } else if (this.mode === 'pinch') {
                this.pinchState.nx = Math.max(-0.65, Math.min(0.65, nx));
                this.pinchState.ny = Math.max(-0.65, Math.min(0.65, ny));
                this.pinchState.amount = Math.max(this.pinchState.amount, 0.35);
                this._spawnScentBurst(pt.x, pt.y, 4, true);
            } else if (this.mode === 'roll') {
                this.rollState.pos = Math.max(-0.75, Math.min(0.75, ny));
                this.rollState.depth = Math.max(this.rollState.depth, 0.45);
            } else if (this.mode === 'shake') {
                this.shakeState.amp = 0.85;
            } else if (this.mode === 'smash') {
                this.smashAmount = Math.max(this.smashAmount, 0.58);
            } else if (this.mode === 'stretch') {
                this.stretchX = nx >= 0 ? 0.18 : -0.18;
                this.stretchY = -0.12;
            } else if (this.mode === 'twist') {
                this.twistAngle += nx >= 0 ? 0.28 : -0.28;
            }

            this.audioEngine?.startSquish(this.mode, this.squishy.rise === 'ultra' ? 1.15 : 0.95);
            this._spawnScentBurst(pt.x, pt.y, this.mode === 'smash' ? 8 : 4, this.mode === 'pinch');
        };

        const onMove = (e) => {
            if (!this.isPressing || !this.squishy) return;
            const pt = this._getCanvasCoords(e);
            const { cx, cy, half } = this._getStageGeometry();
            const nx = Math.max(-1.15, Math.min(1.15, (pt.x - cx) / half));
            const ny = Math.max(-1.15, Math.min(1.15, (pt.y - cy) / half));

            const dxPx = pt.x - this.prevPointerX;
            const dyPx = pt.y - this.prevPointerY;
            const dragSpeed = Math.hypot(dxPx, dyPx) * 60;

            if (this.mode === 'poke') {
                const activeDent = this.dents.find((d) => d.active);
                if (activeDent) {
                    activeDent.nx = Math.max(-0.78, Math.min(0.78, nx));
                    activeDent.ny = Math.max(-0.78, Math.min(0.78, ny));
                }
            } else if (this.mode === 'pinch') {
                this.pinchState.nx = Math.max(-0.68, Math.min(0.68, nx));
                this.pinchState.ny = Math.max(-0.68, Math.min(0.68, ny));
            } else if (this.mode === 'roll') {
                this.rollState.pos = Math.max(-0.82, Math.min(0.82, ny));
                this.rollState.depth = Math.min(1, this.rollState.depth + 0.08);
            } else if (this.mode === 'shake') {
                this.shakeState.amp = Math.min(1, 0.75 + Math.min(0.25, dragSpeed / 900));
            } else if (this.mode === 'stretch') {
                this.stretchX = Math.max(-0.95, Math.min(0.95, (nx - this.startNormX) * 1.15));
                this.stretchY = Math.max(-0.85, Math.min(0.85, (ny - this.startNormY) * 1.15));
            } else if (this.mode === 'twist') {
                const prevAng = Math.atan2(this.prevPointerY - cy, this.prevPointerX - cx);
                const currAng = Math.atan2(pt.y - cy, pt.x - cx);
                let dAng = currAng - prevAng;
                if (dAng > Math.PI) dAng -= Math.PI * 2;
                if (dAng < -Math.PI) dAng += Math.PI * 2;
                const horizBoost = (dxPx / half) * 0.7;
                this.twistAngle = Math.max(-1.75, Math.min(1.75, this.twistAngle + dAng * 1.35 + horizBoost));
            }

            this.prevPointerX = pt.x;
            this.prevPointerY = pt.y;
            this.pointerX = pt.x;
            this.pointerY = pt.y;

            this.audioEngine?.modulateSquish(this._getTotalIntensity(), dragSpeed);
        };

        const onUp = () => {
            if (!this.isPressing || !this.squishy) return;
            this.isPressing = false;
            this.dents.forEach((d) => { d.active = false; });

            const intensity = this._getTotalIntensity();
            if (intensity > 0.1) {
                this.isRecovering = true;
                this.recoveryElapsed = 0;
                this.hasCompletedFullTest = true;
                if (this.mode === 'smash' || this.mode === 'stretch' || this.mode === 'shake') {
                    this.jiggleAmp = this.squishy.riseSeconds <= 1.3 || this.mode === 'shake' ? 0.18 : 0.05;
                    this.jigglePhase = 0;
                }
                this.audioEngine?.startSlowRiseSound(this.squishy.riseSeconds, intensity, this.mode);
            } else {
                this.audioEngine?.stopSquish();
            }
        };

        this.canvas.addEventListener('pointerdown', onDown);
        this.canvas.addEventListener('pointermove', onMove);
        window.addEventListener('pointerup', onUp);
        window.addEventListener('pointercancel', onUp);
    }

    _spawnScentBurst(x, y, count = 2, includeHearts = false) {
        if (!this.squishy) return;
        const scent = SCENTS[this.squishy.scent];
        for (let i = 0; i < count; i++) {
            this.particles.push({
                x: x + (Math.random() - 0.5) * 58,
                y: y + (Math.random() - 0.5) * 36,
                vx: (Math.random() - 0.5) * 46,
                vy: -34 - Math.random() * 44,
                r: 6 + Math.random() * 10,
                alpha: 0.9,
                color: scent.particleColor,
                isHeart: includeHearts && i % 2 === 0,
                label: !includeHearts && i === 0 && Math.random() < 0.35 ? scent.label : null,
            });
        }
    }

    _update(dt) {
        if (!this.squishy) return;

        const T = Math.max(0.6, this.squishy.riseSeconds);
        const k = 3.85 / T;
        const decay = Math.exp(-k * dt);

        this.shakeState.phase += dt * 26;

        if (this.isPressing) {
            if (this.mode === 'poke') {
                this.dents.forEach((d) => {
                    if (d.active) d.depth = Math.min(1, d.depth + dt * 2.5);
                    else d.depth *= decay;
                });
            } else if (this.mode === 'pinch') {
                this.pinchState.amount = Math.min(1, this.pinchState.amount + dt * 2.6);
            } else if (this.mode === 'fist') {
                this.fistAmount = Math.min(1, this.fistAmount + dt * 2.3);
            } else if (this.mode === 'roll') {
                this.rollState.depth = Math.min(1, this.rollState.depth + dt * 2.4);
                // Auto oscillate roller gently if holding still
                if (Math.hypot(this.pointerX - this.prevPointerX, this.pointerY - this.prevPointerY) < 1.5) {
                    this.rollState.pos = Math.sin(this.shakeState.phase * 0.22) * 0.52;
                }
            } else if (this.mode === 'shake') {
                this.shakeState.amp = Math.min(1, Math.max(0.75, this.shakeState.amp));
            } else if (this.mode === 'smash') {
                this.smashAmount = Math.min(1, this.smashAmount + dt * 3.4);
            } else if (this.mode === 'twist') {
                const dir = this.twistAngle >= 0 ? 1 : -1;
                this.twistAngle = Math.max(-1.65, Math.min(1.65, this.twistAngle + dir * dt * 1.1));
            }

            if (this.mode !== 'poke') this.dents.forEach((d) => { d.depth *= decay; });
            if (this.mode !== 'pinch') this.pinchState.amount *= decay;
            if (this.mode !== 'fist') this.fistAmount *= decay;
            if (this.mode !== 'roll') this.rollState.depth *= decay;
            if (this.mode !== 'shake') this.shakeState.amp *= Math.exp(-dt * 5);
            if (this.mode !== 'smash') this.smashAmount *= decay;
            if (this.mode !== 'twist') this.twistAngle *= decay;
            if (this.mode !== 'stretch') {
                this.stretchX *= decay;
                this.stretchY *= decay;
            }

            this.particleCooldown -= dt;
            if (this.particleCooldown <= 0) {
                this._spawnScentBurst(this.pointerX, this.pointerY, 2, this.mode === 'pinch');
                this.particleCooldown = 0.16;
            }
        } else {
            this.dents.forEach((d) => { d.depth *= decay; });
            this.pinchState.amount *= decay;
            this.fistAmount *= decay;
            this.rollState.depth *= decay;
            this.smashAmount *= decay;
            this.twistAngle *= decay;
            this.stretchX *= decay;
            this.stretchY *= decay;
            this.shakeState.amp *= Math.exp(-dt * 2.8);

            if (this.jiggleAmp > 0.002) {
                this.jigglePhase += dt * (T <= 1.3 ? 28 : 14);
                this.jiggleAmp *= Math.exp(-dt * 4.2);
            } else {
                this.jiggleAmp = 0;
            }

            const total = this._getTotalIntensity();
            if (this.isRecovering) {
                this.recoveryElapsed += dt;
                if (total < 0.025) {
                    this.dents = [];
                    this.pinchState.amount = 0;
                    this.fistAmount = 0;
                    this.rollState.depth = 0;
                    this.smashAmount = 0;
                    this.twistAngle = 0;
                    this.stretchX = 0;
                    this.stretchY = 0;
                    this.shakeState.amp = 0;
                    this.isRecovering = false;
                    this.lastRecordedRiseTime = this.recoveryElapsed;
                }
            }
        }

        this.dents = this.dents.filter((d) => d.depth > 0.015 || d.active);

        for (let i = this.particles.length - 1; i >= 0; i--) {
            const p = this.particles[i];
            p.x += p.vx * dt;
            p.y += p.vy * dt;
            p.r += dt * 4.2;
            p.alpha -= dt * 0.8;
            if (p.alpha <= 0) this.particles.splice(i, 1);
        }

        this._emitTelemetry();
    }

    _deformVertex(nx, ny, cx, cy, half) {
        let x = nx;
        let y = ny;

        // 1. MULTI-POKE FINGER DENTS (Up to 8 independent holes!)
        for (const d of this.dents) {
            const dx = x - d.nx;
            const dy = y - d.ny;
            const dist2 = dx * dx + dy * dy;
            const pull = Math.exp(-dist2 / 0.13) * d.depth;
            x -= dx * pull * 0.56;
            y -= dy * pull * 0.56;
            y += pull * 0.14;
        }

        // 2. TWO-FINGER CHEEK PINCH (Cubit Gemas): Squeezes left/right toward pinch center & lifts puckered fold!
        if (this.pinchState.amount > 0.005) {
            const p = this.pinchState;
            const dx = x - p.nx;
            const dy = y - p.ny;
            const dist2 = dx * dx + dy * dy;
            const zone = Math.exp(-dist2 / 0.22) * p.amount;
            // Strong horizontal pinch inward + cute upward cheek pucker bulge!
            x -= dx * zone * 0.72;
            y -= zone * 0.22 - dy * zone * 0.28;
        }

        // 3. FULL FIST SQUEEZE (Genggam 5 Jari): Hourglass waist pinch + lobe bulge
        if (this.fistAmount > 0.005) {
            const f = this.fistAmount;
            const waistFactor = Math.exp(-(y * y) / 0.18);
            const lobeFactor = Math.max(0, Math.abs(y) - 0.25);
            x *= 1 - 0.48 * f * waistFactor + 0.42 * f * lobeFactor;
            y *= 1 + 0.14 * f;
        }

        // 4. ELASTIC STRETCH & PULL (Tarik Melar)
        const sMag = Math.hypot(this.stretchX, this.stretchY);
        if (sMag > 0.005) {
            const gdx = x - this.startNormX;
            const gdy = y - this.startNormY;
            const weight = 0.28 + 0.72 * Math.exp(-(gdx * gdx + gdy * gdy) / 0.95);
            const ux = this.stretchX / sMag;
            const uy = this.stretchY / sMag;
            const perp = -ux * y + uy * x;
            const thin = Math.min(0.32, sMag * 0.26) * Math.exp(-(x * x + y * y) / 0.65);
            x += this.stretchX * weight + uy * perp * thin;
            y += this.stretchY * weight - ux * perp * thin;
        }

        // 5. WOODEN ROLLING PIN WAVE (Giling Kayu): Flattens horizontal band around roller y=rollState.pos!
        if (this.rollState.depth > 0.005) {
            const dyRoll = y - this.rollState.pos;
            const band = Math.exp(-(dyRoll * dyRoll) / 0.09) * this.rollState.depth;
            x *= 1 + band * 0.44; // Dough spreads wide under rolling pin!
            y -= dyRoll * band * 0.55; // Compresses band vertically under the roller!
        }

        // 6. SPIRAL VORTEX TWIST (Pelintir)
        if (Math.abs(this.twistAngle) > 0.005) {
            const r2 = x * x + y * y;
            const ang = this.twistAngle * Math.exp(-r2 / 0.58);
            const cosA = Math.cos(ang);
            const sinA = Math.sin(ang);
            const rx = x * cosA - y * sinA;
            const ry = x * sinA + y * cosA;
            x = rx;
            y = ry;
        }

        // 7. FLAT PALM SMASH (Geprek)
        if (this.smashAmount > 0.005 || this.jiggleAmp > 0.002) {
            const jiggle = Math.sin(this.jigglePhase) * this.jiggleAmp;
            const sm = Math.max(-0.12, this.smashAmount - jiggle);
            const floorY = 0.72;
            y = floorY - (floorY - y) * (1 - sm * 0.64);
            const bottomSpread = 0.7 + 0.3 * ((y + 1) * 0.5);
            x *= 1 + sm * 0.48 * bottomSpread;
        }

        // 8. JELLY PUDDING SHAKE (Kocok Jelly): Top sways & jiggles wildly while base stays anchored!
        if (this.shakeState.amp > 0.005) {
            const heightFactor = Math.max(0, (0.78 - y) / 1.55); // Top moves most, bottom anchored
            const sway = Math.sin(this.shakeState.phase - y * 2.4) * this.shakeState.amp * 0.34 * heightFactor;
            const squashWave = Math.cos(this.shakeState.phase * 2) * this.shakeState.amp * 0.1 * heightFactor;
            x += sway;
            y += squashWave;
        }

        return {
            x: cx + x * half,
            y: cy + y * half,
        };
    }

    _drawTexturedTriangle(ctx, img, u0, v0, u1, v1, u2, v2, x0, y0, x1, y1, x2, y2, isUpperLeft) {
        const mx = (x0 + x1 + x2) / 3;
        const my = (y0 + y1 + y2) / 3;
        const expand = (px, py) => {
            const dx = px - mx;
            const dy = py - my;
            const len = Math.hypot(dx, dy) || 1;
            return [px + (dx / len) * 0.68, py + (dy / len) * 0.68];
        };
        const [cx0, cy0] = expand(x0, y0);
        const [cx1, cy1] = expand(x1, y1);
        const [cx2, cy2] = expand(x2, y2);

        ctx.save();
        ctx.beginPath();
        ctx.moveTo(cx0, cy0);
        ctx.lineTo(cx1, cy1);
        ctx.lineTo(cx2, cy2);
        ctx.closePath();
        ctx.clip();

        if (isUpperLeft) {
            const du = u1 - u0;
            const dv = v2 - v0;
            const a = (x1 - x0) / du;
            const b = (y1 - y0) / du;
            const c = (x2 - x0) / dv;
            const d = (y2 - y0) / dv;
            const e = x0 - a * u0 - c * v0;
            const f = y0 - b * u0 - d * v0;
            ctx.transform(a, b, c, d, e, f);
        } else {
            const du = u0 - u1;
            const dv = v0 - v2;
            const a = (x0 - x1) / du;
            const b = (y0 - y1) / du;
            const c = (x0 - x2) / dv;
            const d = (y0 - y2) / dv;
            const e = x0 - a * u0 - c * v0;
            const f = y0 - b * u0 - d * v0;
            ctx.transform(a, b, c, d, e, f);
        }

        ctx.drawImage(img, 0, 0);
        ctx.restore();
    }

    _emitTelemetry() {
        if (!this.onTelemetry || !this.squishy) return;
        const intensity = this._getTotalIntensity();
        this.onTelemetry({
            mode: this.mode,
            modesTriedCount: this.modesTried.size,
            isPressing: this.isPressing,
            isRecovering: this.isRecovering,
            squishPercent: Math.round(intensity * 100),
            recoveryElapsed: this.recoveryElapsed,
            lastRecordedRiseTime: this.lastRecordedRiseTime,
            expectedRiseSeconds: this.squishy.riseSeconds,
            hasCompletedFullTest: this.hasCompletedFullTest,
        });
    }

    _render() {
        const ctx = this.ctx;
        const w = this.canvas.width;
        const h = this.canvas.height;
        ctx.clearRect(0, 0, w, h);

        if (!this.squishy) return;

        // Sleek Blue Boutique Studio Mat Backdrop!
        const bgGrad = ctx.createLinearGradient(0, 0, 0, h);
        bgGrad.addColorStop(0, '#F0F7FF');
        bgGrad.addColorStop(0.68, '#DBEAFE');
        bgGrad.addColorStop(0.69, '#93C5FD');
        bgGrad.addColorStop(1, '#60A5FA');
        ctx.fillStyle = bgGrad;
        ctx.fillRect(0, 0, w, h);

        ctx.strokeStyle = '#3B82F6';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(0, h * 0.69);
        ctx.lineTo(w, h * 0.69);
        ctx.stroke();

        ctx.fillStyle = '#FFFFFF';
        ctx.strokeStyle = '#93C5FD';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.ellipse(w / 2, h * 0.79, w * 0.4, h * 0.12, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        const { cx, cy, half } = this._getStageGeometry();
        const intensity = this._getTotalIntensity();

        // Ground shadow
        ctx.save();
        ctx.fillStyle = 'rgba(48, 28, 18, 0.22)';
        const shadowRx = half * (0.64 + this.smashAmount * 0.34 + this.rollState.depth * 0.2 - this.fistAmount * 0.1);
        ctx.beginPath();
        ctx.ellipse(cx + this.stretchX * half * 0.35, h * 0.77, shadowRx, half * 0.15, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        // Offscreen crisp render
        this.offCtx.clearRect(0, 0, BUFFER_SIZE, BUFFER_SIZE);
        drawBaseSquishyArtwork(this.offCtx, this.squishy, {
            cx: BUFFER_SIZE / 2,
            cy: BUFFER_SIZE / 2,
            radius: BUFFER_SIZE * 0.36,
            squishIntensity: intensity,
            mode: this.mode,
            drawShadow: false,
        });

        // Deform & draw 11x11 mesh
        const verts = [];
        for (let gy = 0; gy <= GRID_N; gy++) {
            const row = [];
            const ny = (gy / GRID_N) * 2 - 1;
            for (let gx = 0; gx <= GRID_N; gx++) {
                const nx = (gx / GRID_N) * 2 - 1;
                row.push(this._deformVertex(nx, ny, cx, cy, half));
            }
            verts.push(row);
        }

        const cellU = BUFFER_SIZE / GRID_N;
        for (let gy = 0; gy < GRID_N; gy++) {
            const v0 = gy * cellU;
            const v1 = (gy + 1) * cellU;
            for (let gx = 0; gx < GRID_N; gx++) {
                const u0 = gx * cellU;
                const u1 = (gx + 1) * cellU;

                const p00 = verts[gy][gx];
                const p10 = verts[gy][gx + 1];
                const p01 = verts[gy + 1][gx];
                const p11 = verts[gy + 1][gx + 1];

                this._drawTexturedTriangle(
                    ctx, this.offCanvas,
                    u0, v0, u1, v0, u0, v1,
                    p00.x, p00.y, p10.x, p10.y, p01.x, p01.y,
                    true
                );
                this._drawTexturedTriangle(
                    ctx, this.offCanvas,
                    u1, v1, u0, v1, u1, v0,
                    p11.x, p11.y, p01.x, p01.y, p10.x, p10.y,
                    false
                );
            }
        }

        // Tactile Tool & Shading Overlays
        // A. Multi-poke dimples
        for (const d of this.dents) {
            if (d.depth < 0.03) continue;
            const pt = this._deformVertex(d.nx, d.ny, cx, cy, half);
            const dr = half * (0.15 + d.depth * 0.13);
            const grad = ctx.createRadialGradient(pt.x, pt.y, dr * 0.1, pt.x, pt.y, dr);
            grad.addColorStop(0, `rgba(45, 18, 35, ${0.42 * d.depth})`);
            grad.addColorStop(0.55, `rgba(75, 30, 58, ${0.18 * d.depth})`);
            grad.addColorStop(0.85, `rgba(255, 255, 255, ${0.32 * d.depth})`);
            grad.addColorStop(1, 'rgba(255,255,255,0)');
            ctx.fillStyle = grad;
            ctx.beginPath();
            ctx.arc(pt.x, pt.y, dr, 0, Math.PI * 2);
            ctx.fill();
        }

        // B. Two-Finger Pinch Pads (Cubit Gemas)
        if (this.pinchState.amount > 0.04) {
            const p = this.pinchState;
            const centerPt = this._deformVertex(p.nx, p.ny, cx, cy, half);
            const gap = 26 * (1 - p.amount * 0.52);
            ctx.save();
            ctx.fillStyle = `rgba(255, 222, 200, ${0.65 * p.amount})`;
            ctx.strokeStyle = `rgba(92, 48, 32, ${0.5 * p.amount})`;
            ctx.lineWidth = 2;
            [-1, 1].forEach((dir) => {
                ctx.beginPath();
                ctx.ellipse(centerPt.x + dir * gap, centerPt.y + 4, 9, 13, dir * 0.25, 0, Math.PI * 2);
                ctx.fill();
                ctx.stroke();
            });
            ctx.restore();
        }

        // C. Fist 5-finger cushions
        if (this.fistAmount > 0.05) {
            ctx.save();
            const f = this.fistAmount;
            [-0.28, -0.09, 0.09, 0.28].forEach((fy) => {
                const leftPt = this._deformVertex(-0.62, fy, cx, cy, half);
                const rightPt = this._deformVertex(0.62, fy, cx, cy, half);
                ctx.fillStyle = `rgba(255, 224, 200, ${0.55 * f})`;
                ctx.strokeStyle = `rgba(92, 48, 32, ${0.45 * f})`;
                ctx.lineWidth = 2;
                ctx.beginPath();
                ctx.ellipse(leftPt.x - 6, leftPt.y, 14 * f + 5, 8, 0, 0, Math.PI * 2);
                ctx.fill();
                ctx.stroke();
                ctx.beginPath();
                ctx.ellipse(rightPt.x + 6, rightPt.y, 14 * f + 5, 8, 0, 0, Math.PI * 2);
                ctx.fill();
                ctx.stroke();
            });
            ctx.restore();
        }

        // D. Wooden Rolling Pin Bar (Giling Kayu) when actively rolling!
        if (this.isPressing && this.mode === 'roll' && this.rollState.depth > 0.08) {
            const rollY = cy + this.rollState.pos * half;
            ctx.save();
            ctx.globalAlpha = 0.85;
            // Wooden handles
            ctx.fillStyle = '#8C5830';
            ctx.strokeStyle = '#4A2B13';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.roundRect(cx - half * 1.18, rollY - 6, half * 2.36, 12, 6);
            ctx.fill();
            ctx.stroke();
            // Main wooden cylinder roller
            const rGrad = ctx.createLinearGradient(0, rollY - 13, 0, rollY + 13);
            rGrad.addColorStop(0, '#F5D8B5');
            rGrad.addColorStop(0.5, '#D4A06A');
            rGrad.addColorStop(1, '#9C6839');
            ctx.fillStyle = rGrad;
            ctx.beginPath();
            ctx.roundRect(cx - half * 0.92, rollY - 13, half * 1.84, 26, 8);
            ctx.fill();
            ctx.stroke();
            ctx.restore();
        }

        // Floating Scent Puffs & Cute Pinch Hearts!
        for (const p of this.particles) {
            ctx.save();
            ctx.globalAlpha = Math.max(0, p.alpha);
            if (p.isHeart) {
                ctx.fillStyle = '#FF4D79';
                ctx.font = '800 15px sans-serif';
                ctx.fillText('♥', p.x - 6, p.y);
            } else {
                ctx.fillStyle = p.color;
                ctx.beginPath();
                ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
                ctx.fill();
                if (p.label) {
                    ctx.font = '700 11px "Plus Jakarta Sans", sans-serif';
                    ctx.fillStyle = '#52263B';
                    ctx.fillText(`~ ${p.label} ~`, p.x - 24, p.y - p.r - 4);
                }
            }
            ctx.restore();
        }
    }
}
