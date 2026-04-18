import { Injectable } from '@angular/core';
import { SessionService } from './session.service';

@Injectable({
  providedIn: 'root'
})
export class UtilityService {

  isEmptyObject(obj: any): boolean {
    return (obj && (Object.keys(obj).length === 0));
  }

  constructor(
    private sessionService: SessionService
  ) {
  }

  /**
   * Return full name of person
   * @param {OBJECT} person
   */
  getFullName(person: any) {
    if (person) {
      let name = '';

      if (person.first_name && person.first_name.trim().length > 0)
        name = person.first_name.trim();

      if (person.middle_name && person.middle_name.trim().length > 0)
        name += ' ' + person.middle_name;

      if (person.last_name && person.last_name.trim().length > 0)
        name += ' ' + person.last_name;

      return name;
    } else {
      return null;
    }
  }

  /*
   *  Prepares permissions according to modules
   */
  preparePermissions(permissions: any) {
    let preparedPermissions: any = {};
    if (permissions) {
      for (let i = 0; i < permissions.length; i++) {
        if (permissions[i] && permissions[i].module) {
          preparedPermissions[permissions[i].module.toLowerCase()] = permissions[i];
        }
      }
    }

    return preparedPermissions;
  }

  /*
   *  Check if module has read permission
   */
  canRead(module: any) {
    if (module) {
      let permissionsString = this.sessionService.getPermissions();
      if (permissionsString) {
        let permissions = JSON.parse(permissionsString);
        return permissions && permissions[module.name.toLowerCase()] ? permissions[module.name.toLowerCase()].read : false;
      } else {
        return false;
      }
    } else {
      return false;
    }
  }

  /*
   *  Check if module has write permission
   */
  canWrite(module: any) {
    if (module) {
      let permissionsString = this.sessionService.getPermissions();
      if (permissionsString) {
        let permissions = JSON.parse(permissionsString);
        return permissions && permissions[module.name.toLowerCase()] ? permissions[module.name.toLowerCase()].write : false;
      } else {
        return false;
      }
    } else {
      return false;
    }
  }

  /*
   *  Check if module has remove permission
   */
  canRemove(module: any) {
    if (module) {
      let permissionsString = this.sessionService.getPermissions();
      if (permissionsString) {
        let permissions = JSON.parse(permissionsString);
        return permissions && permissions[module.name.toLowerCase()] ? permissions[module.name.toLowerCase()].remove : false;
      } else {
        return false;
      }
    } else {
      return false;
    }
  }

  getDaysInMonth(year: number, month: number): string[] {
    const daysInMonth = new Date(year, month, 0).getDate(); // ✅ Gets correct number of days
    return Array.from({ length: daysInMonth }, (_, i) => (i + 1).toString()); // ✅ Creates array ["1", "2", ..., "30"]
  }

  formatDate(dateString: string): string {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }).replace(',', '');
  }

  objectToQueryString(data: any, excludeEmptyKeys: boolean = true) {
    if (excludeEmptyKeys) {
      const validFilter = Object.fromEntries(
        Object.entries(data).filter(([_, v]) => v !== '' && v !== null && v !== undefined)
      ) as Record<string, string>;

      return new URLSearchParams(validFilter).toString();
    } else {
      return new URLSearchParams(data).toString();
    }
  }
}
