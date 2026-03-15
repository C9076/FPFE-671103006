import { HttpInterceptorFn } from "@angular/common/http";

export const authInterceptor: HttpInterceptorFn = (req, next) => {
    // ดึง token
    const token = localStorage.getItem('auth_token');

    // check token
    if (token) {
        const authReq = req.clone({
            setHeaders: {
                Authorization: 'Bearer ' + token
            }
        });
        return next(authReq);
    }

    return next(req);
};