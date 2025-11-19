export type Module = {
  slug: string;
  title: string;
  summary: string;
  content: React.ReactNode;
};

import CommandBlock from '@/components/CommandBlock';
import Checklist from '@/components/Checklist';

export const modules: Module[] = [
  {
    slug: 'introduccion',
    title: 'Objetivos y Conceptos Clave',
    summary: 'Componentes del router, flujo de arranque y objetivos de la pr?ctica.',
    content: (
      <div>
        <div className="card section">
          <h3>Objetivos</h3>
          <ul>
            <li>Entender componentes y funcionamiento b?sico de routers.</li>
            <li>Aprender el proceso de arranque y configuraci?n inicial.</li>
            <li>Dominar modos de configuraci?n, archivos y contrase?as.</li>
            <li>Configurar enrutamiento est?tico: agregar/eliminar rutas, verificar tabla.</li>
            <li>Comprender y aplicar ACLs (est?ndar y extendidas) para seguridad.</li>
          </ul>
        </div>
        <div className="card section">
          <h3>Componentes B?sicos</h3>
          <ul>
            <li>CPU, memoria (RAM, NVRAM, Flash), buses y puertos.</li>
            <li>Interfaces: GigabitEthernet/Serial; m?dulos SFP/optical.</li>
            <li>Archivos: IOS/imagen en Flash, startup-config en NVRAM, running-config en RAM.</li>
          </ul>
        </div>
        <Checklist
          id="intro"
          items={[
            { key: 'objetivos', label: 'Le? y comprendo los objetivos' },
            { key: 'componentes', label: 'Identifiqu? los componentes clave del router' }
          ]}
        />
      </div>
    )
  },
  {
    slug: 'arranque',
    title: 'Proceso de Arranque e Inicializaci?n',
    summary: 'Secuencia POST/Bootstrap, carga de IOS y configuraci?n inicial.',
    content: (
      <div>
        <div className="card section">
          <h3>Secuencia</h3>
          <ol>
            <li>POST y bootstrap (ROMmon) verifican hardware.</li>
            <li>Carga de IOS desde Flash (o TFTP si configurado).</li>
            <li>Carga de <code>startup-config</code> a <code>running-config</code>.</li>
            <li>Aplicaci?n de configuraciones de interfaces/servicios.</li>
          </ol>
        </div>
        <div className="card section">
          <h3>Asistente Inicial R?pido</h3>
          <p>Comandos de consola para arrancar una configuraci?n m?nima segura:</p>
          <CommandBlock
            title="Inicializaci?n m?nima"
            lines={[
              'enable',
              'configure terminal',
              'hostname R-Sucursal',
              'no ip domain-lookup',
              'service password-encryption',
              'enable secret CL4v3-S3gur4',
              'banner motd ^ADesde este punto, solo personal autorizado.^A',
              'clock timezone UTC 0',
              'ip domain-name empresa.local',
              'crypto key generate rsa modulus 2048',
              'line console 0',
              ' login local',
              ' exit',
              'line vty 0 4',
              ' transport input ssh',
              ' login local',
              ' exit',
              'username netadmin privilege 15 secret Adm1n!23',
              'end',
              'write memory'
            ]}
          />
        </div>
      </div>
    )
  },
  {
    slug: 'configuracion',
    title: 'Modos, Archivos y Contrase?as',
    summary: 'Navegaci?n de modos, gesti?n de configs y endurecimiento b?sico.',
    content: (
      <div>
        <div className="card section">
          <h3>Modos de Configuraci?n</h3>
          <ul>
            <li>Usuario (<code>&gt;</code>), Privilegiado (<code>#</code>), Global (<code>(config)#</code>), de Interfaz (<code>(config-if)#</code>).</li>
            <li>Guardar/cargar: <code>copy running-config startup-config</code>, <code>show startup-config</code>.</li>
          </ul>
        </div>
        <div className="card section">
          <h3>Interfaces</h3>
          <CommandBlock
            title="Configurar interfaces"
            lines={[
              'configure terminal',
              'interface GigabitEthernet0/0',
              ' description LAN Sucursal',
              ' ip address 192.168.10.1 255.255.255.0',
              ' no shutdown',
              ' exit',
              'interface GigabitEthernet0/1',
              ' description Enlace a ISP',
              ' ip address 203.0.113.2 255.255.255.252',
              ' no shutdown',
              ' end',
              'write memory'
            ]}
          />
        </div>
        <Checklist
          id="config"
          items={[
            { key: 'modos', label: 'Puedo moverme entre modos y verificarlos' },
            { key: 'archivos', label: 'S? guardar y restaurar configuraciones' },
            { key: 'ifaces', label: 'Configur? IPs de interfaces correctamente' }
          ]}
        />
      </div>
    )
  },
  {
    slug: 'rutas-estaticas',
    title: 'Enrutamiento Est?tico',
    summary: 'Default route, rutas espec?ficas, eliminar y verificar tabla de rutas.',
    content: (
      <div>
        <div className="card section">
          <h3>Rutas Est?ticas</h3>
          <CommandBlock
            title="Agregar rutas"
            lines={[
              'configure terminal',
              'ip route 0.0.0.0 0.0.0.0 203.0.113.1',
              'ip route 10.20.0.0 255.255.0.0 203.0.113.1',
              'end',
              'write memory'
            ]}
          />
          <CommandBlock
            title="Eliminar y verificar"
            lines={[
              'configure terminal',
              'no ip route 10.20.0.0 255.255.0.0 203.0.113.1',
              'end',
              'show ip route',
              'show ip route static'
            ]}
          />
        </div>
      </div>
    )
  },
  {
    slug: 'acls',
    title: 'Listas de Control de Acceso (ACLs)',
    summary: 'Definici?n, ubicaci?n, tipos est?ndar/extendidas y ejemplos pr?cticos.',
    content: (
      <div>
        <div className="card section">
          <h3>Buenas Pr?cticas</h3>
          <ul>
            <li>Coloca ACL est?ndar cerca del destino; extendidas, cerca del origen.</li>
            <li>Recuerda el <em>implicit deny</em> al final; a?ade l?neas <code>permit</code> necesarias.</li>
            <li>Aplica con <code>ip access-group</code> en la direcci?n correcta (in/out).</li>
          </ul>
        </div>
        <div className="grid section">
          <div className="card">
            <h3>ACL Est?ndar (permitir HQ a VTY)</h3>
            <CommandBlock
              lines={[
                'configure terminal',
                'ip access-list standard ADMIN-HQ',
                ' permit 10.20.0.0 0.0.255.255',
                ' deny any',
                ' exit',
                'line vty 0 4',
                ' access-class ADMIN-HQ in',
                ' transport input ssh',
                ' exit'
              ]}
            />
          </div>
          <div className="card">
            <h3>ACL Extendida (bloquear Telnet desde Internet)</h3>
            <CommandBlock
              lines={[
                'configure terminal',
                'ip access-list extended EDGE-IN',
                ' deny tcp any any eq telnet',
                ' permit ip any any',
                ' exit',
                'interface GigabitEthernet0/1',
                ' ip access-group EDGE-IN in',
                ' exit'
              ]}
            />
          </div>
        </div>
        <CommandBlock
          title="Verificaci?n"
          lines={[
            'show access-lists',
            'show ip interface GigabitEthernet0/1',
            'show running-config | section access-list'
          ]}
        />
        <Checklist
          id="acls"
          items={[
            { key: 'ubicacion', label: 'Entiendo ubicaci?n in/out y est?ndar/extendida' },
            { key: 'deny', label: 'Consider? el deny impl?cito al final' }
          ]}
        />
      </div>
    )
  }
];
