#!/usr/bin/env node

/**
 * Script de Prueba - Sistema de Email La Cacha
 * Verifica que todo esté configurado correctamente
 */

const fs = require('fs');
const path = require('path');

console.log('\n🧪 VERIFICANDO CONFIGURACIÓN - LA CACHA EMAIL SYSTEM\n');
console.log('═'.repeat(50));

let allGood = true;

// Verificar Node.js version
console.log('\n✓ Node.js version:', process.version);

// Verificar archivos necesarios
console.log('\n📁 Verificando archivos...');
const requiredFiles = [
    'server.js',
    'package.json',
    '.env',
    'reportes.html',
    'assets/utils.js'
];

requiredFiles.forEach(file => {
    if (fs.existsSync(path.join(__dirname, file))) {
        console.log(`  ✅ ${file}`);
    } else {
        console.log(`  ❌ ${file} - NO ENCONTRADO`);
        allGood = false;
    }
});

// Verificar .env
console.log('\n🔐 Verificando .env...');
try {
    require('dotenv').config();
    const gmailUser = process.env.GMAIL_USER;
    const gmailPass = process.env.GMAIL_PASSWORD;
    
    if (gmailUser && gmailUser !== 'tu-email@gmail.com') {
        console.log(`  ✅ GMAIL_USER configurado: ${gmailUser.substring(0, 10)}...`);
    } else {
        console.log('  ❌ GMAIL_USER no configurado o es placeholder');
        allGood = false;
    }
    
    if (gmailPass && gmailPass !== 'tu-contraseña-app') {
        console.log(`  ✅ GMAIL_PASSWORD configurada: ${gmailPass.substring(0, 4)}...`);
    } else {
        console.log('  ❌ GMAIL_PASSWORD no configurada o es placeholder');
        allGood = false;
    }
} catch (err) {
    console.log('  ❌ Error leyendo .env:', err.message);
    allGood = false;
}

// Verificar package.json
console.log('\n📦 Verificando dependencias...');
try {
    const pkg = JSON.parse(fs.readFileSync(path.join(__dirname, 'package.json'), 'utf8'));
    const requiredDeps = ['express', 'nodemailer', 'cors', 'dotenv', 'body-parser'];
    
    requiredDeps.forEach(dep => {
        if (pkg.dependencies[dep]) {
            console.log(`  ✅ ${dep} en package.json`);
        } else {
            console.log(`  ❌ ${dep} NO en package.json`);
            allGood = false;
        }
    });
} catch (err) {
    console.log('  ❌ Error leyendo package.json:', err.message);
    allGood = false;
}

// Verificar node_modules
console.log('\n⚙️  Verificando módulos instalados...');
const requiredModules = ['express', 'nodemailer', 'cors', 'dotenv'];
let modulesOk = true;

requiredModules.forEach(mod => {
    try {
        require(mod);
        console.log(`  ✅ ${mod} instalado`);
    } catch (err) {
        console.log(`  ❌ ${mod} NO instalado - ejecuta: npm install`);
        modulesOk = false;
        allGood = false;
    }
});

// Resultado final
console.log('\n' + '═'.repeat(50));
if (allGood && modulesOk) {
    console.log('\n✅ ¡TODAS LAS VERIFICACIONES PASARON!\n');
    console.log('Próximos pasos:');
    console.log('  1. npm start  (Inicia el servidor)');
    console.log('  2. Abre login.html en tu navegador');
    console.log('  3. Ve a Reportes → Enviar por Correo\n');
    process.exit(0);
} else {
    console.log('\n❌ ALGUNAS VERIFICACIONES FALLARON\n');
    console.log('Soluciones:');
    if (!modulesOk) {
        console.log('  • Ejecuta: npm install');
    }
    console.log('  • Configura .env con tus credenciales');
    console.log('  • Ver SETUP_EMAIL.md para instrucciones detalladas\n');
    process.exit(1);
}
