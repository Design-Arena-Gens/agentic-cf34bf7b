import CommandBlock from '@/components/CommandBlock';
import Checklist from '@/components/Checklist';

export default function PracticaPage() {
  return (
    <div>
      <h1>Pr?ctica Guiada: Sucursal Remota Segura (90 min)</h1>
      <p className="tag">Escenario: Conectar sucursal a HQ y a Internet, aplicando seguridad b?sica.</p>

      <section className="card section">
        <h3>Topolog?a y Direccionamiento</h3>
        <ul>
          <li>LAN Sucursal: 192.168.10.0/24 (Gateway: 192.168.10.1 en R-Sucursal)</li>
          <li>Enlace a ISP: 203.0.113.0/30 (R-Sucursal = 203.0.113.2, ISP = 203.0.113.1)</li>
          <li>Red HQ: 10.20.0.0/16 (al otro lado del ISP)</li>
          <li>Gesti?n remota solo por SSH desde HQ; bloquear Telnet desde Internet</li>
        </ul>
        <table className="table" style={{ marginTop: 12 }}>
          <thead><tr><th>Interfaz</th><th>Descripci?n</th><th>IP / M?scara</th></tr></thead>
          <tbody>
            <tr><td>Gi0/0</td><td>LAN Sucursal</td><td>192.168.10.1 / 255.255.255.0</td></tr>
            <tr><td>Gi0/1</td><td>Enlace a ISP</td><td>203.0.113.2 / 255.255.255.252</td></tr>
          </tbody>
        </table>
      </section>

      <section className="card section">
        <h3>1) Inicializaci?n y Endurecimiento</h3>
        <CommandBlock
          lines={[
            'enable',
            'configure terminal',
            'hostname R-Sucursal',
            'no ip domain-lookup',
            'service password-encryption',
            'enable secret CL4v3-S3gur4',
            'banner motd ^AAcceso restringido a personal autorizado.^A',
            'ip domain-name empresa.local',
            'crypto key generate rsa modulus 2048',
            'username netadmin privilege 15 secret Adm1n!23',
            'line console 0',
            ' login local',
            ' exit',
            'line vty 0 4',
            ' transport input ssh',
            ' login local',
            ' exit',
            'end',
            'write memory'
          ]}
        />
      </section>

      <section className="card section">
        <h3>2) Configuraci?n de Interfaces</h3>
        <CommandBlock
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
            'show ip interface brief'
          ]}
        />
      </section>

      <section className="card section">
        <h3>3) Enrutamiento Est?tico</h3>
        <CommandBlock
          lines={[
            'configure terminal',
            'ip route 0.0.0.0 0.0.0.0 203.0.113.1',
            'ip route 10.20.0.0 255.255.0.0 203.0.113.1',
            'end',
            'show ip route',
            'ping 8.8.8.8 source 203.0.113.2',
            'ping 10.20.0.1 source 203.0.113.2'
          ]}
        />
      </section>

      <section className="card section">
        <h3>4) ACLs de Seguridad</h3>
        <div className="alert">
          <p>Asegura SSH desde HQ y bloquea Telnet desde Internet hacia la sucursal.</p>
        </div>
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
            ' exit',
            'ip access-list extended EDGE-IN',
            ' deny tcp any any eq telnet',
            ' permit ip any any',
            ' exit',
            'interface GigabitEthernet0/1',
            ' ip access-group EDGE-IN in',
            ' exit',
            'end'
          ]}
        />
      </section>

      <section className="card section">
        <h3>5) Verificaci?n y Mantenimiento</h3>
        <CommandBlock
          lines={[
            'show ip interface brief',
            'show ip route',
            'show access-lists',
            'show ip interface GigabitEthernet0/1',
            'show running-config | section access-list',
            'write memory'
          ]}
        />
      </section>

      <section className="card section success">
        <h3>Checklist de Logro</h3>
        <Checklist
          id="practica"
          items={[
            { key: 'endurecimiento', label: 'Endurecimiento inicial aplicado (enable secret, SSH, banner)' },
            { key: 'interfaces', label: 'Interfaces configuradas y operativas (Gi0/0, Gi0/1)' },
            { key: 'rutas', label: 'Rutas est?ticas agregadas (default y HQ)' },
            { key: 'acls', label: 'ACL est?ndar y extendida aplicadas correctamente' },
            { key: 'verificacion', label: 'Verificaci?n realizada (show, ping)' },
          ]}
        />
      </section>

      <section className="card section">
        <h3>Soluci?n de Problemas</h3>
        <ul>
          <li>Sin salida a Internet: verifica default route y gateway ISP.</li>
          <li>SSH desde HQ falla: revisa <code>access-class</code> en VTY y ACL de origen.</li>
          <li>Telnet a?n permitido: confirma aplicaci?n <code>ip access-group</code> en Gi0/1 direcci?n <code>in</code>.</li>
          <li>Rutas ausentes: usa <code>show ip route</code> y corrige prefijos/m?scaras.</li>
        </ul>
      </section>
    </div>
  );
}
